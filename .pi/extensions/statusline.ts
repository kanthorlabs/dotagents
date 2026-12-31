import { basename } from "node:path";
import type { ExtensionAPI, ExtensionContext } from "@earendil-works/pi-coding-agent";

const RESET = "\x1b[0m";
const BOLD = "\x1b[1m";
const COLORS = { path: 75, git: 214, model: 141, ctx: 79, fiveHour: 210, sevenDay: 183, sep: 240 };
const SEPARATOR = " | ";

type Part = { text: string; color: number; bold?: boolean };
type Segment = Part[];
type Limit = { utilization: number; reset?: number };
type Limits = { fiveHour?: Limit; sevenDay?: Limit };
type CodexWindow = { used_percent?: unknown; window_minutes?: unknown; reset_at?: unknown };
type CodexLimit = Limit & { minutes?: number };
type CodexRateEvent = {
  type?: unknown;
  metered_limit_name?: unknown;
  limit_name?: unknown;
  rate_limits?: { primary?: CodexWindow | null; secondary?: CodexWindow | null } | null;
};

function paint({ text, color, bold }: Part): string {
  return `${bold ? BOLD : ""}\x1b[38;5;${color}m${text}${RESET}`;
}

function plain(segment: Segment): string {
  return segment.map((part) => part.text).join("");
}

function readLimit(headers: Record<string, string>, window: "5h" | "7d"): Limit | undefined {
  const utilization = Number(headers[`anthropic-ratelimit-unified-${window}-utilization`]);
  if (!Number.isFinite(utilization)) return undefined;
  const reset = Number(headers[`anthropic-ratelimit-unified-${window}-reset`]);
  return { utilization, reset: Number.isFinite(reset) ? reset : undefined };
}

function readCodexLimit(window: CodexWindow | null | undefined): CodexLimit | undefined {
  const used = window?.used_percent;
  if (typeof used !== "number" || !Number.isFinite(used) || used < 0) return undefined;
  const duration = window?.window_minutes;
  const minutes = typeof duration === "number" && Number.isInteger(duration) && duration > 0 ? duration : undefined;
  const timestamp = window?.reset_at;
  const reset = typeof timestamp === "number" && timestamp > 0 && Number.isFinite(new Date(timestamp * 1000).getTime())
    ? timestamp
    : undefined;
  if (used === 0 && minutes === undefined && reset === undefined) return undefined;
  return { utilization: Math.min(used, 100) / 100, minutes, reset };
}

function readCodexHeader(headers: Record<string, string>, window: "primary" | "secondary"): CodexLimit | undefined {
  const value = (suffix: string) => Number(headers[`x-codex-${window}-${suffix}`]?.trim() || NaN);
  return readCodexLimit({
    used_percent: value("used-percent"),
    window_minutes: value("window-minutes"),
    reset_at: value("reset-at")
  });
}

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

function clock(date: Date): string {
  const hours = date.getHours();
  return `${pad(hours % 12 || 12)}:${pad(date.getMinutes())} ${hours < 12 ? "AM" : "PM"}`;
}

function day(date: Date): string {
  return `${pad(date.getMonth() + 1)}/${pad(date.getDate())} ${clock(date)}`;
}

function tokens(count: number): string {
  if (count >= 1_000_000) return `${(count / 1_000_000).toFixed(1)}M`;
  if (count >= 1000) return `${Math.round(count / 1000)}k`;
  return String(count);
}

function limitSegment(label: string, limit: Limit | undefined, color: number, format: (date: Date) => string): Segment[] {
  if (!limit) return [];
  const remaining = Math.round(100 - limit.utilization * 100);
  const reset = limit.reset === undefined ? "" : ` (${format(new Date(limit.reset * 1000))})`;
  return [[{ text: `${label}: ${remaining}%${reset}`, color }]];
}

function codexLimitSegment(window: "primary" | "secondary", limit: CodexLimit | undefined, color: number): Segment[] {
  const minutes = limit?.minutes;
  if (minutes === undefined) return limitSegment(window, limit, color, day);
  if (minutes % 1440 === 0) return limitSegment(`${minutes / 1440}d`, limit, color, day);
  const label = minutes % 60 === 0 ? `${minutes / 60}h` : `${minutes}m`;
  return limitSegment(label, limit, color, minutes >= 1440 ? day : clock);
}

function segments(ctx: ExtensionContext, branch: string | null, limits: Segment[]): Segment[] {
  const project: Segment = [{ text: basename(ctx.cwd), color: COLORS.path, bold: true }];
  if (branch) project.push({ text: ":", color: COLORS.sep }, { text: branch, color: COLORS.git });
  const result = [project];
  const model = ctx.model?.name ?? ctx.model?.id;
  if (model) result.push([{ text: model, color: COLORS.model }]);
  const usage = ctx.getContextUsage();
  if (usage?.percent != null) {
    const size = usage.tokens == null ? "" : ` (${tokens(usage.tokens)})`;
    result.push([{ text: `ctx: ${Math.round(usage.percent)}%${size}`, color: COLORS.ctx }]);
  }
  return [...result, ...limits];
}

function fit(line: Segment[], width: number): string {
  const visible = [...line];
  while (visible.length > 1 && [...visible.map(plain).join(SEPARATOR)].length > width) visible.pop();
  const text = visible.map(plain).join(SEPARATOR);
  if ([...text].length > width) return [...text].slice(0, width).join("");
  return visible.map((segment) => segment.map(paint).join("")).join(paint({ text: SEPARATOR, color: COLORS.sep }));
}

export default function (pi: ExtensionAPI) {
  const anthropicLimits: Limits = {};
  let codexLimits: { primary?: CodexLimit; secondary?: CodexLimit } = {};
  let requestRender: (() => void) | undefined;

  function updateCodexLimits(primary: CodexLimit | undefined, secondary: CodexLimit | undefined) {
    if (!primary && !secondary) return;
    codexLimits = { primary, secondary };
    requestRender?.();
  }

  pi.on("after_provider_response", (event, ctx) => {
    if (ctx.model?.provider === "openai-codex") {
      updateCodexLimits(readCodexHeader(event.headers, "primary"), readCodexHeader(event.headers, "secondary"));
    } else if (ctx.model?.provider === "anthropic") {
      const fiveHour = readLimit(event.headers, "5h");
      const sevenDay = readLimit(event.headers, "7d");
      if (!fiveHour && !sevenDay) return;
      if (fiveHour) anthropicLimits.fiveHour = fiveHour;
      if (sevenDay) anthropicLimits.sevenDay = sevenDay;
      requestRender?.();
    }
  });

  pi.on("provider_stream_event", (event) => {
    if (event.provider !== "openai-codex") return;
    const data = event.data as CodexRateEvent | null;
    if (data?.type !== "codex.rate_limits") return;
    const bucket = data.metered_limit_name ?? data.limit_name;
    if (bucket != null && (typeof bucket !== "string" || bucket.trim().toLowerCase() !== "codex")) return;
    updateCodexLimits(readCodexLimit(data.rate_limits?.primary), readCodexLimit(data.rate_limits?.secondary));
  });

  pi.on("model_select", () => requestRender?.());

  pi.on("session_start", (_event, ctx) => {
    if (!ctx.hasUI) return;
    ctx.ui.setFooter((tui, _theme, footerData) => {
      requestRender = () => tui.requestRender();
      const unsubscribe = footerData.onBranchChange(() => tui.requestRender());
      return {
        dispose() {
          unsubscribe();
          requestRender = undefined;
        },
        invalidate() {},
        render(width: number): string[] {
          const provider = ctx.model?.provider;
          let limits: Segment[] = [];
          if (provider === "anthropic") {
            limits = [
              ...limitSegment("5h", anthropicLimits.fiveHour, COLORS.fiveHour, clock),
              ...limitSegment("7d", anthropicLimits.sevenDay, COLORS.sevenDay, day)
            ];
          } else if (provider === "openai-codex") {
            limits = [
              ...codexLimitSegment("primary", codexLimits.primary, COLORS.fiveHour),
              ...codexLimitSegment("secondary", codexLimits.secondary, COLORS.sevenDay)
            ];
          }
          return [fit(segments(ctx, footerData.getGitBranch(), limits), width)];
        }
      };
    });
  });
}

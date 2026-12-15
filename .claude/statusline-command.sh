#!/bin/sh
# Claude Code status line
# Segments: project path | git branch | model | ctx used | 5h limit | 7d limit

input=$(cat)

# --- colours (ANSI, will be dimmed by the terminal) ---
RESET="\033[0m"
BOLD="\033[1m"
DIM="\033[2m"

C_PATH="\033[38;5;75m"    # steel blue  — project dir
C_GIT="\033[38;5;214m"   # amber       — git branch
C_MODEL="\033[38;5;141m" # lavender    — model name
C_CTX="\033[38;5;79m"    # teal        — context %
C_5H="\033[38;5;210m"    # salmon      — 5-hour limit
C_7D="\033[38;5;183m"    # lilac       — 7-day limit
C_ACCT="\033[38;5;151m"
C_SEP="\033[38;5;240m"   # grey        — separators

SEP=" ${C_SEP}|${RESET} "

# --- project path (basename of project_dir, falling back to cwd) ---
project_dir=$(echo "$input" | jq -r '.workspace.project_dir // .cwd // empty')
if [ -n "$project_dir" ]; then
  proj=$(basename "$project_dir")
else
  proj="?"
fi

# --- git branch (via worktree first, then live git) ---
branch=$(echo "$input" | jq -r '.worktree.branch // empty')
if [ -z "$branch" ]; then
  # try a live git call; skip lock to stay non-blocking
  branch=$(git -C "$project_dir" --no-optional-locks branch --show-current 2>/dev/null)
fi

# --- model display name ---
model=$(echo "$input" | jq -r '.model.display_name // .model.id // empty')

account=$(jq -r '.oauthAccount.emailAddress // empty' "${CLAUDE_CONFIG_DIR:-$HOME}/.claude.json" 2>/dev/null)

# --- context used % ---
ctx_used=$(echo "$input" | jq -r '.context_window.used_percentage // empty')
ctx_tokens=$(echo "$input" | jq -r '.context_window.current_usage // empty | (.input_tokens // 0) + (.cache_creation_input_tokens // 0) + (.cache_read_input_tokens // 0)')

# --- rate limits ---
five_h=$(echo "$input"  | jq -r '.rate_limits.five_hour.used_percentage  // empty')
five_h_reset=$(echo "$input" | jq -r '.rate_limits.five_hour.resets_at // empty | floor')
seven_d=$(echo "$input" | jq -r '.rate_limits.seven_day.used_percentage  // empty')
seven_d_reset=$(echo "$input" | jq -r '.rate_limits.seven_day.resets_at // empty | floor')

format_epoch() {
  date -r "$1" "+$2" 2>/dev/null || date -d "@$1" "+$2"
}

if [ -n "$five_h" ]; then
  echo "$input" | jq -c '{session_id, rate_limits, updated_at: now}' > "$HOME/.claude/rate-limits.json.tmp" 2>/dev/null \
    && mv "$HOME/.claude/rate-limits.json.tmp" "$HOME/.claude/rate-limits.json"
fi

# --- assemble segments ---
out=""

# project + branch
if [ -n "$branch" ]; then
  out="${C_PATH}${BOLD}${proj}${RESET}${C_SEP}:${RESET}${C_GIT}${branch}${RESET}"
else
  out="${C_PATH}${BOLD}${proj}${RESET}"
fi

if [ -n "$account" ]; then
  out="${out}${SEP}${C_ACCT}${account}${RESET}"
fi

# model
if [ -n "$model" ]; then
  out="${out}${SEP}${C_MODEL}${model}${RESET}"
fi

# context used
if [ -n "$ctx_used" ]; then
  ctx_int=$(printf '%.0f' "$ctx_used")
  ctx_seg="ctx: ${ctx_int}%"
  if [ -n "$ctx_tokens" ]; then
    ctx_tokens_label=$(awk -v n="$ctx_tokens" 'BEGIN { if (n >= 1000000) printf "%.1fM", n / 1000000; else if (n >= 1000) printf "%.0fk", n / 1000; else printf "%d", n }')
    ctx_seg="${ctx_seg} (${ctx_tokens_label})"
  fi
  out="${out}${SEP}${C_CTX}${ctx_seg}${RESET}"
fi

# 5-hour limit (show remaining = 100 - used)
if [ -n "$five_h" ]; then
  five_rem=$(printf '%.0f' "$(echo "100 - $five_h" | bc)")
  five_seg="5h: ${five_rem}%"
  if [ -n "$five_h_reset" ]; then
    five_seg="${five_seg} ($(format_epoch "$five_h_reset" '%I:%M %p'))"
  fi
  out="${out}${SEP}${C_5H}${five_seg}${RESET}"
fi

# 7-day limit (show remaining)
if [ -n "$seven_d" ]; then
  seven_rem=$(printf '%.0f' "$(echo "100 - $seven_d" | bc)")
  seven_seg="7d: ${seven_rem}%"
  if [ -n "$seven_d_reset" ]; then
    seven_seg="${seven_seg} ($(format_epoch "$seven_d_reset" '%m/%d %I:%M %p'))"
  fi
  out="${out}${SEP}${C_7D}${seven_seg}${RESET}"
fi

printf "%b\n" "$out"

C_WARM="\033[38;5;114m"
C_LOW="\033[38;5;221m"
C_COLD="\033[38;5;203m"
CACHE_SEP=" · "

cache_fields=$(echo "$input" | jq -r '
  .prompt_cache // empty
  | [ (.warm | tostring),
      (.ttl // ""),
      (.expires_at // "" | tostring),
      (if .hit_ratio == null then "" else (.hit_ratio * 100 | round | tostring) end),
      (.misses // "" | tostring),
      ((.last_miss_cause.causes // []) | join(",")),
      (if .recache_tokens_if_cold == null then "" else (.recache_tokens_if_cold / 1000 | round | tostring) end)
    ]
  | join("|")')

[ -n "$cache_fields" ] || exit 0

IFS='|' read -r c_warm c_ttl c_expires c_hit c_misses c_cause c_recache_k <<EOF
$cache_fields
EOF

now=$(date +%s)
remaining=""
if [ -n "$c_expires" ]; then
  remaining=$((c_expires - now))
fi

if [ "$c_warm" = "true" ] && { [ -z "$remaining" ] || [ "$remaining" -gt 0 ]; }; then
  case "$c_ttl" in
    *m) ttl_s=$((${c_ttl%m} * 60)) ;;
    *h) ttl_s=$((${c_ttl%h} * 3600)) ;;
    *)  ttl_s="" ;;
  esac

  colour="$C_WARM"
  seg="cache ●"
  [ -n "$c_ttl" ] && seg="${seg} ${c_ttl}"

  if [ -n "$remaining" ]; then
    if [ -n "$ttl_s" ] && [ "$ttl_s" -gt 0 ]; then
      [ $((remaining * 5)) -lt "$ttl_s" ] && colour="$C_LOW"
      filled=$(((remaining * 6 + ttl_s / 2) / ttl_s))
      [ "$filled" -gt 6 ] && filled=6
      bar=""
      i=0
      while [ "$i" -lt 6 ]; do
        if [ "$i" -lt "$filled" ]; then bar="${bar}█"; else bar="${bar}░"; fi
        i=$((i + 1))
      done
      seg="${seg} ${bar}"
    fi
    if [ "$remaining" -ge 60 ]; then
      seg="${seg} $((remaining / 60))m left"
    else
      seg="${seg} ${remaining}s left"
    fi
  fi

  [ -n "$c_hit" ] && seg="${seg}${CACHE_SEP}hit ${c_hit}%"
  [ -n "$c_misses" ] && seg="${seg}${CACHE_SEP}misses ${c_misses}"
else
  colour="$C_COLD"
  seg="cache ○ cold"
  [ -n "$c_recache_k" ] && seg="${seg}${CACHE_SEP}next message re-caches ${c_recache_k}k tokens"
  [ -n "$c_cause" ] && seg="${seg}${CACHE_SEP}last miss: ${c_cause}"
fi

printf "%b\n" "${colour}${seg}${RESET}"

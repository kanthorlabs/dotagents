const pipelines = { estimate: [], quote: [] };

function rulesOf(pipeline) {
  if (!Object.hasOwn(pipelines, pipeline)) throw new RangeError(`unknown pipeline ${pipeline}`);
  return pipelines[pipeline];
}

export function register(pipeline, rule) {
  const rules = rulesOf(pipeline);
  if (typeof rule?.name !== "string" || typeof rule.apply !== "function") {
    throw new TypeError("a rule needs a name and an apply function");
  }
  if (rules.some((existing) => existing.name === rule.name)) {
    throw new RangeError(`pipeline ${pipeline} already has the rule ${rule.name}`);
  }
  const order = rule.order ?? 0;
  let index = rules.length;
  while (index > 0 && rules[index - 1].order > order) index -= 1;
  rules.splice(index, 0, { ...rule, order });
}

export function run(pipeline, state) {
  for (const rule of rulesOf(pipeline)) {
    if (rule.when && !rule.when(state)) continue;
    rule.apply(state);
  }
  return state;
}

export function ruleNames(pipeline) {
  return rulesOf(pipeline).map((rule) => rule.name);
}

export function mergeConfig(baseCfg, overrides = {}) {
  return { ...baseCfg, ...overrides, elements: overrides.elements || baseCfg.elements };
}

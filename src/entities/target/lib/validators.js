export function isTargetConfig(obj) {
  return obj && typeof obj.id === 'string' && Array.isArray(obj.elements);
}

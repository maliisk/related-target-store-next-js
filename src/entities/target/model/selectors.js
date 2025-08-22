export function getElement(cfg, id) {
  return (cfg?.elements || []).find(el => el.id === id) || null;
}

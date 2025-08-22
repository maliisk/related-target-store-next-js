export function bindTriggers(triggers, onOpen) {
  const disposers = [];
  if (!triggers) return () => {};

  if (triggers.openOnLoad) {
    const t = setTimeout(() => onOpen(), 0);
    disposers.push(() => clearTimeout(t));
  }

  if (triggers.exitIntent) {
    const onMouseOut = (e) => { if (e.clientY <= 0) onOpen(); };
    document.addEventListener('mouseout', onMouseOut);
    disposers.push(() => document.removeEventListener('mouseout', onMouseOut));
  }

  if (typeof triggers.onScrollPercent === 'number') {
    const handler = () => {
      const total = document.body.scrollHeight - window.innerHeight;
      const pct = total > 0 ? (window.scrollY / total) * 100 : 100;
      if (pct >= triggers.onScrollPercent) {
        onOpen();
        window.removeEventListener('scroll', handler);
      }
    };
    window.addEventListener('scroll', handler, { passive: true });
    disposers.push(() => window.removeEventListener('scroll', handler));
  }

  return () => disposers.forEach(fn => fn());
}

'use client';
import { useEffect } from 'react';
import TargetOverlay from '@/features/target-editor/ui/TargetOverlay.jsx';
import { useRuntimeStore } from '../model/useRuntimeStore.js';
import { bindTriggers } from '../lib/triggers.js';

export default function Popup({ config }) {
  const { isOpen, open, close } = useRuntimeStore();

  useEffect(() => {
    const unbind = bindTriggers(config.triggers, open);
    return () => unbind && unbind();
  }, [config, open]);

  if (!isOpen) return null;

  const img = typeof window !== 'undefined' && window.innerWidth > 768 ? config.image.desktop : config.image.mobile;
  const titleEl = (config.elements || []).find(el => el.id === 'title');
  const cta = (config.elements || []).find(el => el.id === 'cta');

  return (
    <TargetOverlay>
      <div id="vl-popup-overlay" role="dialog" aria-modal="true">
        <div id="vl-popup">
          <div id="vl-popup-header">
            <span>{config.title || 'Popup'}</span>
            <button onClick={close} className="vl-btn">×</button>
          </div>
          {img ? <img src={img} alt="popup" style={{width:'100%', display:'block'}} /> : null}
          <div id="vl-popup-body">
            <h3 style={{margin:0}}>{titleEl?.value || 'Başlık'}</h3>
            <p style={{margin:0}}>{config.description || ''}</p>
            <div id="vl-popup-actions">
              {cta ? <a className="vl-btn primary" href={cta.href || '#'}>{cta.label || 'Go'}</a> : null}
            </div>
          </div>
        </div>
      </div>
    </TargetOverlay>
  );
}

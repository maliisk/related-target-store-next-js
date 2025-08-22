'use client';
import { useEffect } from 'react';
import { useEditorStore } from '../model/useEditorStore.js';
import { defaultPopup } from '@/shared/config/defaults/popup.js';

export default function EditorPanel() {
  const { activeTarget, setActiveTarget, updateElement } = useEditorStore();

  useEffect(() => { if (!activeTarget) setActiveTarget(defaultPopup); }, [activeTarget, setActiveTarget]);

  if (!activeTarget) return null;
  const titleEl = activeTarget.elements.find(el => el.id === 'title');

  return (
    <aside style={{border:'1px solid #eee', borderRadius:8, padding:12}}>
      <strong>Editor Panel</strong>
      <div style={{display:'grid', gap:8, marginTop:8}}>
        <label>
          Başlık (title element):
          <input
            style={{width:'100%', padding:8, marginTop:4}}
            value={titleEl?.value || ''}
            onChange={(e)=>updateElement('title', { value: e.target.value })}
          />
        </label>
      </div>
    </aside>
  );
}

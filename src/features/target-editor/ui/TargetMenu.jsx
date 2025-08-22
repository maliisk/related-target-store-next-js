'use client';
import { useState } from 'react';
export default function TargetMenu() {
  const [type, setType] = useState('popup');
  return (
    <aside style={{border:'1px solid #eee', borderRadius:8, padding:12, marginBottom:12}}>
      <strong>Target Menu</strong>
      <div style={{marginTop:8, display:'grid', gap:8}}>
        <label><input type="radio" name="t" checked={type==='popup'} onChange={()=>setType('popup')} /> Popup</label>
        <label><input type="radio" name="t" checked={type==='banner'} onChange={()=>setType('banner')} /> Banner</label>
        <label><input type="radio" name="t" checked={type==='notification'} onChange={()=>setType('notification')} /> Notification</label>
      </div>
    </aside>
  );
}

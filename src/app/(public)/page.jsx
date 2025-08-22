import MainSlider from '@/shared/ui/components/MainSlider.jsx';
import TargetMenu from '@/features/target-editor/ui/TargetMenu.jsx';
import EditorPanel from '@/features/target-editor/ui/EditorPanel.jsx';
import Popup from '@/features/target-renderer/ui/Popup.jsx';
import { defaultPopup } from '@/shared/config/defaults/popup.js';

export default function HomePage() {
  return (
    <>
      <MainSlider />
      <div className="container" style={{ display:'grid', gridTemplateColumns:'1fr 320px', gap:16, alignItems:'start', padding:'16px 0' }}>
        <div>
          <h2>Playground</h2>
          <p>Sağ panelden düzenle. İlk yüklemede popup tetiklenir (openOnLoad).</p>
          <Popup config={defaultPopup} />
        </div>
        <div>
          <TargetMenu />
          <EditorPanel />
        </div>
      </div>
    </>
  );
}

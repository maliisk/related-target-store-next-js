import Popup from '@/features/target-renderer/ui/Popup.jsx';
import { defaultPopup } from '@/shared/config/defaults/popup.js';

export const dynamic = 'force-dynamic';

export default function PreviewPage() {
  return (
    <div className="container" style={{ padding:'24px 0' }}>
      <h1>Preview</h1>
      <Popup config={{ ...defaultPopup, triggers: { openOnLoad: true } }} />
    </div>
  );
}

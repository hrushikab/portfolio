import { useId, useRef } from 'react';
import { X } from 'lucide-react';
import { useDialogLightDismiss } from '../hooks/useMotion';

export default function ModalDialog({ isOpen, onClose, title, subtitle, children }) {
  const dialogRef = useRef(null);
  const titleId = useId();

  useDialogLightDismiss(dialogRef, isOpen, onClose);

  return (
    <dialog
      ref={dialogRef}
      className="portfolio-dialog"
      closedby="any"
      aria-labelledby={titleId}
    >
      <div className="dialog-inner">
        <div className="dialog-head">
          <div>
            <h1 id={titleId} className="dialog-title">
              {title}
            </h1>
            {subtitle && (
              <p style={{ margin: '6px 0 0', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            className="dialog-close"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close dialog"
            autoFocus
          >
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

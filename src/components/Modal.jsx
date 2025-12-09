export default function Modal({ children, onClose }) {
  return (
    <div className="modal-overlay" role="presentation">
      <div className="modal-content" role="dialog" aria-modal="true">
        <button className="close-btn" onClick={onClose} aria-label="Fermer la fenêtre">×</button>
        {children}
      </div>
    </div>
  );
}

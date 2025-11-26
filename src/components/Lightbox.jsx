export default function Lightbox({ url, onClose }) {
  if (!url) return null;

  return (
    <div className="lightbox" onClick={onClose}>
      <img src={url} alt="full" className="lightbox-img" />
    </div>
  );
}

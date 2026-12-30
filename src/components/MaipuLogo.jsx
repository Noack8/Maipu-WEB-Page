import './MaipuLogo.css';

export default function MaipuLogo({ className = '', width = 310 }) {
  return (
    <img
      src="/logo_en.png"
      alt="Maipu - Make IT Intelligent"
      className={`maipu-logo ${className}`.trim()}
      style={{ width: `${width}px` }}
      draggable="false"
    />
  );
}
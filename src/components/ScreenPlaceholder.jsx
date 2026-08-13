export default function ScreenPlaceholder({ label, image }) {
  if (image) {
    return (
      <div className="screen-placeholder has-image">
        <div className="screen-placeholder-chrome" aria-hidden="true">
          <span className="screen-placeholder-dot" />
          <span className="screen-placeholder-dot" />
          <span className="screen-placeholder-dot" />
        </div>
        <div className="screen-placeholder-imgwrap">
          <img src={image} alt={label} loading="lazy" />
        </div>
        <span className="screen-placeholder-caption">{label}</span>
      </div>
    )
  }

  return (
    <div className="screen-placeholder">
      <div className="screen-placeholder-chrome" aria-hidden="true">
        <span className="screen-placeholder-dot" />
        <span className="screen-placeholder-dot" />
        <span className="screen-placeholder-dot" />
      </div>
      <div className="screen-placeholder-body">
        <svg
          className="screen-placeholder-icon"
          viewBox="0 0 24 24"
          width="30"
          height="30"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="14" rx="1.5" />
          <path d="M3 15l5-4.5 4 3.5 4-5 5 6" />
          <circle cx="8" cy="8.5" r="1.4" />
        </svg>
        <span className="screen-placeholder-label">{label}</span>
      </div>
    </div>
  )
}

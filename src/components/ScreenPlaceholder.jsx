export default function ScreenPlaceholder({ label }) {
  return (
    <div className="screen-placeholder">
      <div className="screen-placeholder-frame" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.4">
          <rect x="3" y="4" width="18" height="14" rx="1.5" />
          <path d="M3 15l5-4.5 4 3.5 4-5 5 6" />
          <circle cx="8" cy="8.5" r="1.4" />
        </svg>
      </div>
      <span className="screen-placeholder-label">{label}</span>
    </div>
  )
}

/**
 * Pause / play control for content that moves on its own for more than five
 * seconds (WCAG 2.2.2 Pause, Stop, Hide).
 */
export function PauseButton({
  paused,
  onToggle,
  what,
  className = '',
}: {
  paused: boolean
  onToggle: () => void
  what: string
  className?: string
}) {
  return (
    <button
      type="button"
      className={`pause-button ${className}`}
      onClick={onToggle}
      aria-label={`${paused ? 'Play' : 'Pause'} ${what}`}
    >
      <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
        {paused ? (
          <path d="M4.5 2.8v10.4L13 8 4.5 2.8Z" fill="currentColor" />
        ) : (
          <>
            <rect x="3.5" y="2.5" width="3" height="11" rx="1" fill="currentColor" />
            <rect x="9.5" y="2.5" width="3" height="11" rx="1" fill="currentColor" />
          </>
        )}
      </svg>
    </button>
  )
}

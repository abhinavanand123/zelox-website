import { useTheme } from '../hooks/useTheme'
import Hover from './Hover'

/** Sun/moon button in the nav that flips light ⇄ dark and persists the choice. */
export default function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const isDark = theme === 'dark'

  return (
    <Hover
      as="button"
      type="button"
      onClick={toggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Light theme' : 'Dark theme'}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        width: 36, height: 36, padding: 0, borderRadius: 10,
        border: '1px solid var(--border)', background: 'var(--fill)',
        color: 'var(--text-mute)', cursor: 'pointer', transition: 'color .15s, border-color .15s',
      }}
      hoverStyle={{ color: 'var(--text)', borderColor: 'var(--border-hover)' }}
    >
      {isDark ? (
        // sun
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="12" cy="12" r="4.2" />
          <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5 5l1.4 1.4M17.6 17.6L19 19M19 5l-1.4 1.4M6.4 17.6L5 19" />
        </svg>
      ) : (
        // moon
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
        </svg>
      )}
    </Hover>
  )
}

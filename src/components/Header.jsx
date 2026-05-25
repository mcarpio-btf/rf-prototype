import { useApp } from '../context/AppContext'
import { IconChevronLeft, IconX } from './Icons'

export default function Header({ title, onBack, onClose, transparent, showBack = true }) {
  const { goBack } = useApp()

  const handleBack = onBack || (() => goBack('home'))

  return (
    <div
      className="app-header"
      style={{
        background: transparent ? 'transparent' : 'white',
        position: 'absolute', top: 0, left: 0, right: 0,
        height: 96, zIndex: 10,
      }}
    >
      {/* status bar spacer */}
      <div style={{ height: 44 }} />
      <div className="header-nav">
        {/* back / close left */}
        {showBack ? (
          <button className="icon-btn" onClick={handleBack} style={{ background: 'transparent' }}>
            <IconChevronLeft size={24} color="#0f1c14" />
          </button>
        ) : (
          <div style={{ width: 40 }} />
        )}

        {/* title center */}
        {title ? (
          <span
            className="t-body-lg"
            style={{ color: 'var(--text-primary)', position: 'absolute', left: '50%', transform: 'translateX(-50%)', whiteSpace: 'nowrap' }}
          >
            {title}
          </span>
        ) : null}

        {/* optional right close */}
        {onClose ? (
          <button className="icon-btn" onClick={onClose} style={{ background: 'var(--bg-neutral)' }}>
            <IconX size={24} color="#0f1c14" />
          </button>
        ) : (
          <div style={{ width: 40 }} />
        )}
      </div>
    </div>
  )
}

import { useApp } from '../context/AppContext'
import { IconArrowUpRight, IconMenu, IconClock, IconHome, IconStar, IconPeople } from '../components/Icons'
import avatar from '../assets/avatar.png'
import buddy from '../assets/buddy.png'

export default function HomeScreen() {
  const { navigate } = useApp()

  return (
    <div
      className="screen"
      style={{
        background: 'var(--surface)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Hero area */}
      <div
        className="hero-gradient"
        style={{
          position: 'relative',
          flexShrink: 0,
          borderBottomLeftRadius: 32,
          borderBottomRightRadius: 32,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          padding: '120px 24px 40px',
          overflow: 'hidden',
        }}
      >
        {/* Header bar */}
        <div
          style={{
            position: 'absolute', top: 0, left: 0, right: 0,
            height: 96
            , display: 'flex', alignItems: 'flex-end',
            padding: '0 16px 8px 16px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
            <img src={avatar} alt="Avatar" style={{ width: 48, height: 48, borderRadius: '50%', objectFit: 'cover' }} />
          </div>
          <button className="icon-btn" style={{ background: 'transparent' }}>
            <IconMenu size={28} color="var(--text-primary)" />
          </button>
        </div>

        {/* Hero content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <h1 className="t-display-sm" style={{ color: 'var(--text-primary)' }}>
              Tu tarjeta virtual está en camino
            </h1>
            <p className="t-body-md" style={{ color: 'var(--text-primary)', maxWidth: 300 }}>
              Mientras tanto, planifica tus recargas para disponer de saldo en el próximo periodo de recarga.
            </p>
          </div>
          <button
            className="btn-cta"
            style={{ background: 'var(--fill-enabled)', color: 'white', alignSelf: 'flex-start' }}
            onClick={() => navigate('welcome')}
          >
            Configurar recargas de saldo
          </button>
        </div>
      </div>

      {/* Content section */}
      <div
        style={{
          flex: 1,
          overflow: 'hidden',
          padding: '24px 24px 0',
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        <h2 className="t-h-md" style={{ color: 'var(--text-primary)' }}>Tu tarjeta virtual</h2>
        <div
          className="card"
          style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 24 }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div
              style={{
                width: 48, height: 48, borderRadius: 24,
                background: 'var(--surface-variable)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <IconClock size={28} color="var(--text-primary)" />
            </div>
            <button className="icon-btn" style={{ background: 'var(--fill-enabled)' }} onClick={() => navigate('welcome')}>
              <IconArrowUpRight size={24} color="white" />
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <p className="t-h-sm" style={{ color: 'var(--text-primary)' }}>
              Tu tarjeta virtual está en proceso de activación
            </p>
            <p className="t-body-md" style={{ color: 'var(--text-variant)' }}>
              Mientras tanto, planifica tus recargas para disponer de saldo en el próximo periodo de recarga.
            </p>
          </div>
        </div>
      </div>

      {/* NavBar — normal flow */}
      <div style={{ flexShrink: 0 }}>
        <div className="navbar">
          <div className="navbar-item">
            <IconHome size={24} color="#939995" />
            <span>Home</span>
          </div>
          <div className="navbar-item">
            <IconStar size={24} color="#939995" />
            <span>Beneficios</span>
          </div>
          <div className="navbar-item">
            <IconPeople size={24} color="#939995" />
            <span>Social</span>
          </div>
          <img src={buddy} alt="Buddy" style={{ width: 48, height: 48, borderRadius: 24, objectFit: 'cover' }} />
        </div>
        <div className="navbar-safe" />
      </div>
    </div>
  )
}

import { useApp } from '../context/AppContext'
import { IconChevronLeft } from '../components/Icons'
import iconHomeRestaurante from '../assets/iconHomeRestaurante.png'
import iconHomeTransporte from '../assets/iconHomeTransporte.png'

function Toggle({ on, onToggle }) {
  return (
    <div
      onClick={onToggle}
      role="switch"
      aria-checked={on}
      style={{
        width: 48, height: 28, borderRadius: 14, padding: 2,
        background: on ? '#108755' : '#939995',
        transition: 'background 0.25s ease',
        cursor: 'pointer', flexShrink: 0,
        display: 'flex', alignItems: 'center',
      }}
    >
      <div style={{
        width: 24, height: 24, borderRadius: '50%', background: 'white',
        transform: on ? 'translateX(20px)' : 'translateX(0)',
        transition: 'transform 0.25s ease',
        boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
      }} />
    </div>
  )
}

export default function ConfiguracionAcumulacion() {
  const { goBack, navigate, pocketToggles, setPocketToggles } = useApp()

  function toggleRestaurante() {
    setPocketToggles(prev => ({ ...prev, restaurante: !prev.restaurante }))
  }
  function toggleTransporte() {
    setPocketToggles(prev => ({ ...prev, transporte: !prev.transporte }))
  }

  return (
    <div className="screen" style={{ background: 'var(--surface)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

      {/* Header */}
      <div style={{ flexShrink: 0, height: 118, display: 'flex', flexDirection: 'column' }}>
        <div style={{ height: 54 }} />
        <div style={{ height: 64, display: 'flex', alignItems: 'center', paddingLeft: 8, paddingRight: 16 }}>
          <button className="icon-btn" style={{ background: 'transparent' }} onClick={() => goBack('restaurante-activo-pocket')}>
            <IconChevronLeft size={24} color="var(--text-primary)" />
          </button>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: 18, fontWeight: 400, lineHeight: 1.5, color: 'var(--text-primary)', flex: 1, textAlign: 'center' }}>
            Acumulación de saldo
          </span>
          <div style={{ width: 40 }} />
        </div>
      </div>

      {/* Scrollable content */}
      <div style={{ flex: 1, overflowY: 'auto', scrollbarWidth: 'none', paddingTop: 64, paddingLeft: 24, paddingRight: 24, paddingBottom: 24 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

          {/* Intro */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h2 className="t-h-md" style={{ color: 'var(--text-primary)' }}>Acumulación de saldo</h2>
            <p className="t-body-md" style={{ color: 'var(--text-primary)', lineHeight: 1.6 }}>
              La acumulación de saldo te permite guardar lo que no hayas consumido en un periodo para usarlo en los siguientes.
            </p>
            <button
              onClick={() => navigate('detalle-acumulacion')}
              style={{ background: 'transparent', cursor: 'pointer', alignSelf: 'flex-start', padding: 0, display: 'flex', alignItems: 'center', gap: 2 }}
            >
              <span className="t-body-md" style={{ color: '#108755', fontWeight: 700 }}>Conoce cómo funciona</span>
              <span style={{ color: '#108755', fontSize: 18, lineHeight: 1 }}>›</span>
            </button>
          </div>

          <div className="divider" />

          <h2 className="t-h-sm" style={{ color: 'var(--text-primary)' }}>Configuración</h2>
          <p className="t-body-md" style={{ color: 'var(--text-primary)' }}>Selecciona en qué beneficio quieres activar la acumulación de saldo.</p>

          {/* Toggle rows */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>

            {/* Restaurante */}
            <div style={{ display: 'flex', alignItems: 'left', justifyContent: 'space-between', gap: 8, padding: '16px 0', borderBottom: '1px solid var(--outline-subtle)' }}>
              <div style={{ display: 'flex', alignItems: 'left', gap: 12 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span className="t-body-md" style={{ fontWeight: 700, color: 'var(--text-primary)' }}>Tarjeta restaurante</span>
                  <span className="t-body-sm" style={{ color: 'var(--text-subtle)' }}>
                    Cada mes se descontarán hasta 220,00 € de tu nómina.
                  </span>
                </div>
              </div>
              <Toggle on={pocketToggles.restaurante} onToggle={toggleRestaurante} />
            </div>

            {/* Transporte */}
            <div style={{ display: 'flex', alignItems: 'left', justifyContent: 'space-between', gap: 8, padding: '16px 0' }}>
              <div style={{ display: 'flex', alignItems: 'left', gap: 12 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span className="t-body-md" style={{ fontWeight: 700, color: 'var(--text-primary)' }}>Tarjeta transporte</span>
                  <span className="t-body-sm" style={{ color: 'var(--text-subtle)' }}>
                    Cada mes se descontarán hasta 136,36 € de tu nómina.
                  </span>
                </div>
              </div>
              <Toggle on={pocketToggles.transporte} onToggle={toggleTransporte} />
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

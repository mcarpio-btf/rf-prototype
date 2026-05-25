import { useApp, MOVIMIENTOS } from '../context/AppContext'
import { IconArrowUpRight, IconMenu, IconHome, IconStar, IconPeople } from '../components/Icons'
import iconHomeRestaurante from '../assets/iconHomeRestaurante.png'
import iconHomeTransporte from '../assets/iconHomeTransporte.png'
import avatar from '../assets/avatar.png'
import buddy from '../assets/buddy.png'

const RECENT = MOVIMIENTOS.filter(m => m.tipo !== 'recarga').slice(0, 3)

function fmt(n) {
  return Math.abs(n).toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

export default function HomeActivoPocket() {
  const { navigate, setSelectedTransactionId } = useApp()

  function handleTxClick(id) {
    setSelectedTransactionId(id)
    navigate('detalle-gasto')
  }

  return (
    <div className="screen" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', background: 'var(--surface)' }}>
      {/* Header */}
      <div
        className="hero-gradient"
        style={{ flexShrink: 0, position: 'relative', padding: '54px 16px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
      >
        <img src={avatar} alt="Avatar" style={{ width: 48, height: 48, borderRadius: '50%', objectFit: 'cover' }} />
        <button className="icon-btn" style={{ background: 'transparent' }}>
          <IconMenu size={28} color="var(--text-primary)" />
        </button>
      </div>

      {/* Scrollable content */}
      <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', scrollbarWidth: 'none' }}>
        <div style={{ padding: '24px 24px 0', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <h2 className="t-h-md" style={{ color: 'var(--text-primary)' }}>Tu tarjeta virtual</h2>
          <p className="t-body-sm" style={{ color: 'var(--text-variant)' }}>
            Próxima recarga: <strong>20/04/2026</strong>
          </p>
        </div>

        {/* Balance cards */}
        <div style={{ padding: '16px 24px', display: 'flex', gap: 16 }}>
          <div
            className="balance-card"
            onClick={() => navigate('restaurante-activo-pocket')}
            role="button"
            tabIndex={0}
            style={{ cursor: 'pointer' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <img src={iconHomeRestaurante} alt="Restaurante" style={{ width: 32, height: 32, borderRadius: 17, objectFit: 'cover' }} />
              <button className="icon-btn" style={{ width: 32, height: 32, background: 'transparent' }}>
                <IconArrowUpRight size={20} color="var(--text-primary)" />
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3 }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 600, lineHeight: '110%', letterSpacing: '-0.32px', color: 'var(--text-primary)' }}>309,00</span>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 600, lineHeight: '110%', color: 'var(--text-primary)', paddingBottom: 2 }}>€</span>
              </div>
              <p className="t-body-sm" style={{ color: 'var(--text-primary)' }}>Saldo <strong>restaurante</strong></p>
            </div>
          </div>

          <div className="balance-card" style={{ cursor: 'default' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <img src={iconHomeTransporte} alt="Transporte" style={{ width: 32, height: 32, borderRadius: 17, objectFit: 'cover' }} />
              <button className="icon-btn" style={{ width: 32, height: 32, background: 'transparent' }}>
                <IconArrowUpRight size={20} color="var(--text-primary)" />
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3 }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 600, lineHeight: '110%', letterSpacing: '-0.32px', color: 'var(--text-primary)' }}>136,66</span>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 600, lineHeight: '110%', color: 'var(--text-primary)', paddingBottom: 2 }}>€</span>
              </div>
              <p className="t-body-sm" style={{ color: 'var(--text-primary)' }}>Saldo <strong>transporte</strong></p>
            </div>
          </div>
        </div>

        {/* Últimos movimientos */}
        <div style={{ padding: '8px 24px 24px', display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 className="t-h-sm" style={{ color: 'var(--text-primary)' }}>Últimos movimientos</h3>
            <button style={{ display: 'flex', alignItems: 'center', gap: 2, background: 'transparent', cursor: 'pointer' }}>
              <span className="t-body-sm" style={{ color: 'var(--text-primary)' }}>Ver todos</span>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--text-primary)' }}>&gt;</span>
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {RECENT.map((tx, i) => (
              <div
                key={tx.id}
                className="tx-item"
                onClick={() => handleTxClick(tx.id)}
                style={{ cursor: 'pointer', ...(i === RECENT.length - 1 ? { borderBottom: 'none' } : {}) }}
              >
                <div className="tx-row">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1 }}>
                    <img src={iconHomeRestaurante} alt={tx.nombre} style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }} />
                    <span className="t-body-sm" style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{tx.nombre}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 3, flexShrink: 0 }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 600, lineHeight: '120%', letterSpacing: '0.2px', color: 'var(--text-primary)' }}>{fmt(tx.importe)}</span>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 600, color: 'var(--text-primary)' }}>€</span>
                  </div>
                </div>
                {tx.ahorro != null && (
                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <span className="t-body-sm" style={{ fontWeight: 700, color: '#108755' }}>
                      Has ahorrado {fmt(tx.ahorro)} €
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* NavBar */}
      <div style={{ flexShrink: 0 }}>
        <div className="navbar">
          <div className="navbar-item"><IconHome size={24} color="#939995" /><span>Home</span></div>
          <div className="navbar-item"><IconStar size={24} color="#939995" /><span>Beneficios</span></div>
          <div className="navbar-item"><IconPeople size={24} color="#939995" /><span>Social</span></div>
          <img src={buddy} alt="Buddy" style={{ width: 48, height: 48, borderRadius: 24, objectFit: 'cover' }} />
        </div>
        <div className="navbar-safe" />
      </div>
    </div>
  )
}

import { useApp, MOVIMIENTOS } from '../context/AppContext'
import { IconChevronLeft, IconMenu, IconInfo, IconChevronRight } from '../components/Icons'
import heroRestaurante from '../assets/heroRestaurante.png'
import TransaccionItem from '../components/TransaccionItem'

export default function RestauranteActivadoScreen() {
  const { goBack, navigate } = useApp()

  return (
    <div className="screen" style={{ background: 'var(--surface)', overflowY: 'auto', overflowX: 'hidden', scrollbarWidth: 'none' }}>

      {/* ── Hero photo section ──────────────────────────── */}
      <div className="hero-photo" style={{ height: 364, flexShrink: 0 }}>
        <img
          src={heroRestaurante}
          alt="Tarjeta restaurante"
          className="hero-photo-img"
          style={{ height: 364, objectPosition: 'center' }}
        />
        <div className="hero-photo-overlay" />

        {/* Header overlay */}
        <div
          style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: 96,
            display: 'flex', alignItems: 'flex-end', padding: '0 16px 8px 8px',
            zIndex: 2,
          }}
        >
          <button
            className="icon-btn"
            style={{ background: 'transparent' }}
            onClick={() => goBack('home-activo')}
          >
            <IconChevronLeft size={24} color="white" />
          </button>
          <span className="t-body-lg" style={{ flex: 1, textAlign: 'center', color: 'white' }}>
            Tarjeta restaurante
          </span>
          <button className="icon-btn" style={{ background: 'transparent' }}>
            <IconMenu size={28} color="white" />
          </button>
        </div>

        {/* Hero content */}
        <div
          style={{
            position: 'absolute', bottom: 24, left: 24, right: 24,
            display: 'flex', flexDirection: 'column', gap: 16, zIndex: 2,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 600, color: 'white', lineHeight: '110%', letterSpacing: '-0.36px' }}>
              Saldo disponible total
            </span>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8 }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 60, fontWeight: 600, color: 'white', lineHeight: '110%', letterSpacing: '-1.5px' }}>
                53,50
              </span>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 48, fontWeight: 600, color: 'white', lineHeight: '110%', letterSpacing: '-1.2px', paddingBottom: 4 }}>
                €
              </span>
            </div>
          </div>
          <button
            className="btn-cta"
            style={{ background: 'white', color: 'var(--text-primary)', alignSelf: 'flex-start', paddingRight: 16 }}
          >
            Ver tarjeta &nbsp;→
          </button>
        </div>
      </div>

      {/* ── heroSelect (green bar) ──────────────────────── */}
      <div
        className="hero-select"
        onClick={() => navigate('recharge-activo')}
        style={{ cursor: 'pointer' }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span className="t-body-md" style={{ color: 'var(--text-primary)' }}>
            Recarga <strong>Abril</strong>
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3 }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 600, lineHeight: '120%', color: 'var(--text-primary)' }}>200,00</span>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 600, lineHeight: '110%', color: 'var(--text-primary)' }}>€</span>
          </div>
          <IconChevronRight size={24} color="var(--text-primary)" />
        </div>
      </div>

      {/* ── Balance data ─────────────────────────────────── */}
      <div style={{ padding: '32px 24px', display: 'flex', flexDirection: 'column' }}>
        <div className="balance-row">
          <span className="t-body-md" style={{ color: 'var(--text-primary)' }}>Tu consumo este periodo</span>
          <div style={{ display: 'flex', gap: 3 }}>
            <span className="t-body-md" style={{ fontWeight: 700, color: 'var(--text-primary)' }}>56,50</span>
            <span className="t-body-md" style={{ fontWeight: 700, color: 'var(--text-primary)' }}>€</span>
          </div>
        </div>
        <div className="balance-row">
          <span className="t-body-md" style={{ color: 'var(--text-primary)' }}>Has ahorrado</span>
          <div style={{ display: 'flex', gap: 3 }}>
            <span className="t-body-md" style={{ fontWeight: 700, color: 'var(--text-primary)' }}>13,88</span>
            <span className="t-body-md" style={{ fontWeight: 700, color: 'var(--text-primary)' }}>€</span>
          </div>
        </div>
        <div className="balance-row">
          <span className="t-body-md" style={{ color: 'var(--text-primary)' }}>Próxima recarga</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span className="t-body-md" style={{ fontWeight: 700, color: 'var(--text-primary)' }}>01/04/2026</span>
            <IconInfo size={18} color="var(--text-subtle)" />
          </div>
        </div>
      </div>

      {/* Divider */}
      <div style={{ margin: '0 24px', height: 4, background: 'var(--outline-subtle)', borderRadius: 2 }} />

      {/* ── Transactions ─────────────────────────────────── */}
      <div style={{ padding: '32px 24px 32px', display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h3 className="t-h-md" style={{ color: 'var(--text-primary)' }}>Tus movimientos</h3>
          <button style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'transparent', cursor: 'pointer' }}>
            <span className="t-body-md" style={{ color: 'var(--text-primary)' }}>Filtrar</span>
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {MOVIMIENTOS.map((tx, i) => (
            <TransaccionItem
              key={tx.id}
              id={tx.id}
              nombre={tx.nombre}
              tipo={tx.tipo}
              estado={tx.estado}
              fecha={tx.fecha}
              importe={tx.importe}
              ahorro={tx.ahorro}
              isLast={i === MOVIMIENTOS.length - 1}
            />
          ))}
          {/* Spinner decorativo */}
          <div style={{ display: 'flex', justifyContent: 'center', padding: '24px 0' }}>
            <div className="spinner" />
          </div>
        </div>
      </div>

    </div>
  )
}

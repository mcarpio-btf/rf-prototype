import { useApp } from '../context/AppContext'
import { IconChevronLeft, IconMenu, IconInfo, IconChevronRight } from '../components/Icons'
import heroRestaurante from '../assets/heroRestaurante.png'
import iconHomeRestaurante from '../assets/iconHomeRestaurante.png'
import recargaTarjetaitem from '../assets/recargaTarjetaitem.png'

const ESTADO_COLOR = { Confirmado: 'var(--text-primary)', Pendiente: 'var(--text-disabled)', Rechazado: 'var(--error)' }

function fmtTx(n) {
  const abs = Math.abs(n)
  const s = abs.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  return n < 0 ? `-${s}` : s
}

function PocketTxItem({ tx, isLast, onPress }) {
  const iconSrc = (tx.tipo === 'recarga' || tx.tipo === 'acumulado') ? recargaTarjetaitem : iconHomeRestaurante
  const color   = ESTADO_COLOR[tx.estado] ?? 'var(--text-primary)'
  return (
    <div className="tx-item" onClick={onPress ?? undefined} style={{ cursor: onPress ? 'pointer' : 'default', ...(isLast ? { borderBottom: 'none' } : {}) }}>
      <div className="tx-row">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 0 }}>
          <img src={iconSrc} alt={tx.nombre} style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }} />
          <span className="t-body-sm" style={{ fontWeight: 700, color, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{tx.nombre}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 3, flexShrink: 0 }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 600, lineHeight: '120%', letterSpacing: '0.2px', color }}>{fmtTx(tx.importe)}</span>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 600, color }}>€</span>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="t-label" style={{ color: 'var(--text-subtle)' }}>{tx.fecha}</span>
        {tx.ahorro != null && (
          <span className="t-body-sm" style={{ fontWeight: 700, color: '#108755' }}>
            Has ahorrado {Math.abs(tx.ahorro).toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €
          </span>
        )}
      </div>
    </div>
  )
}

const POCKET_MOVIMIENTOS = [
  { id: 101, nombre: 'Cafe de la rue',              tipo: 'restaurante', estado: 'Confirmado', fecha: '15 abril',    importe: -15.00,  ahorro: 3.10  },
  { id: 102, nombre: 'Trattoria Luigui',            tipo: 'restaurante', estado: 'Confirmado', fecha: '06 abril',    importe: -28.60,  ahorro: 8.58  },
  { id: 103, nombre: 'Heladeria Toto Gelato',       tipo: 'restaurante', estado: 'Confirmado', fecha: '29 marzo',    importe: -8.20,   ahorro: 1.80  },
  { id: 104, nombre: 'Recarga tarjeta restaurante', tipo: 'recarga',     estado: 'Confirmado', fecha: '20 marzo',    importe: 110.00,  ahorro: null  },
  { id: 108, nombre: 'Saldo acumulado restaurante', tipo: 'acumulado',   estado: 'Confirmado', fecha: '20 marzo',    importe: 145.50,  ahorro: null  },
  { id: 105, nombre: 'GlovoApp',                    tipo: 'restaurante', estado: 'Confirmado', fecha: '28 febrero',  importe: -74.50,  ahorro: 28.58 },
  { id: 106, nombre: 'Casa Manolo 2',               tipo: 'restaurante', estado: 'Pendiente',  fecha: '10 febrero',  importe: -13.28,  ahorro: null  },
  { id: 107, nombre: 'Frutería Noviciado20',        tipo: 'restaurante', estado: 'Rechazado',  fecha: '2 febrero',   importe: -6.33,   ahorro: null  },
  { id: 109, nombre: 'Recarga tarjeta restaurante', tipo: 'recarga',     estado: 'Confirmado', fecha: '01 febrero',  importe: 110.00,  ahorro: null  },
]

export default function RestauranteActivoPocket() {
  const { goBack, navigate, setSelectedPocketTx } = useApp()

  function handleTxPress(tx) {
    setSelectedPocketTx(tx)
    navigate(tx.tipo === 'acumulado' ? 'detalle-acumulacion' : 'pocket-detalle-gasto')
  }

  return (
    <div className="screen" style={{ background: 'var(--surface)', overflowY: 'auto', overflowX: 'hidden', scrollbarWidth: 'none' }}>

      {/* ── Hero photo ───────────────────────────────────── */}
      <div className="hero-photo" style={{ height: 364, flexShrink: 0 }}>
        <img src={heroRestaurante} alt="Tarjeta restaurante" className="hero-photo-img" style={{ height: 364, objectPosition: 'center' }} />
        <div className="hero-photo-overlay" />

        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 96, display: 'flex', alignItems: 'flex-end', padding: '0 16px 8px 8px', zIndex: 2 }}>
          <button className="icon-btn" style={{ background: 'transparent' }} onClick={() => goBack('home-activo-pocket')}>
            <IconChevronLeft size={24} color="white" />
          </button>
          <span className="t-body-lg" style={{ flex: 1, textAlign: 'center', color: 'white' }}>Tarjeta restaurante</span>
          <button className="icon-btn" style={{ background: 'transparent' }}>
            <IconMenu size={28} color="white" />
          </button>
        </div>

        <div style={{ position: 'absolute', bottom: 24, left: 24, right: 24, display: 'flex', flexDirection: 'column', gap: 16, zIndex: 2 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 600, color: 'white', lineHeight: '110%', letterSpacing: '-0.36px' }}>
              Saldo disponible total
            </span>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8 }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 60, fontWeight: 600, color: 'white', lineHeight: '110%', letterSpacing: '-1.5px' }}>309,00</span>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 48, fontWeight: 600, color: 'white', lineHeight: '110%', letterSpacing: '-1.2px', paddingBottom: 4 }}>€</span>
            </div>
          </div>
          <button className="btn-cta" style={{ background: 'white', color: 'var(--text-primary)', alignSelf: 'flex-start', paddingRight: 16 }}>
            Ver tarjeta &nbsp;→
          </button>
        </div>
      </div>

      {/* ── heroSelect — Saldo acumulado ─────────────────── */}
      <div className="hero-select" onClick={() => navigate('configuracion-acumulacion')} style={{ cursor: 'pointer' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span className="t-body-md" style={{ color: 'var(--text-primary)' }}>
            Saldo <strong>acumulado</strong>
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3 }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 600, lineHeight: '120%', color: 'var(--text-primary)' }}>89,00</span>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 600, lineHeight: '110%', color: 'var(--text-primary)' }}>€</span>
          </div>
          <IconChevronRight size={24} color="var(--text-primary)" />
        </div>
      </div>

      {/* ── Balance data ──────────────────────────────────── */}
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
            <span className="t-body-md" style={{ fontWeight: 700, color: 'var(--text-primary)' }}>20/04/2026</span>
            <IconInfo size={18} color="var(--text-subtle)" />
          </div>
        </div>
      </div>

      {/* Divider */}
      <div style={{ margin: '0 24px', height: 4, background: 'var(--outline-subtle)', borderRadius: 2 }} />

      {/* ── Transactions ──────────────────────────────────── */}
      <div style={{ padding: '32px 24px 32px', display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h3 className="t-h-md" style={{ color: 'var(--text-primary)' }}>Tus movimientos</h3>
          <button style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'transparent', cursor: 'pointer' }}>
            <span className="t-body-md" style={{ color: 'var(--text-primary)' }}>Filtrar</span>
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {POCKET_MOVIMIENTOS.map((tx, i) => (
            <PocketTxItem
              key={tx.id}
              tx={tx}
              isLast={i === POCKET_MOVIMIENTOS.length - 1}
              onPress={tx.tipo === 'acumulado' ? undefined : () => handleTxPress(tx)}
            />
          ))}
          <div style={{ display: 'flex', justifyContent: 'center', padding: '24px 0' }}>
            <div className="spinner" />
          </div>
        </div>
      </div>
    </div>
  )
}

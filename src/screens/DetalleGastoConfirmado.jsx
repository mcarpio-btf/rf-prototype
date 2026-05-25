import { useApp, MOVIMIENTOS } from '../context/AppContext'
import { IconChevronLeft, IconCheck, IconChevronRight } from '../components/Icons'
import detalleGastoRestaurante from '../assets/detalleGastoRestaurante.png'

function fmt(n) {
  return Math.abs(n).toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

function DataRow({ label, value, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, paddingTop: 16 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', width: '100%' }}>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 16, fontWeight: 400, lineHeight: 1.5, color: 'var(--text-primary)', flexShrink: 0 }}>
          {label}
        </span>
        {children ?? (
          <span style={{ fontFamily: 'var(--font-body)', fontSize: 16, fontWeight: 700, lineHeight: 1.5, color: 'var(--text-primary)', textAlign: 'right' }}>
            {value}
          </span>
        )}
      </div>
      <div className="divider" />
    </div>
  )
}

export default function DetalleGastoConfirmado() {
  const { selectedTransactionId, prevScreen, goBack } = useApp()
  const tx = MOVIMIENTOS.find(m => m.id === selectedTransactionId)
  if (!tx) return null

  return (
    <div className="screen" style={{ background: 'var(--surface)', overflow: 'hidden' }}>

      {/* ── Hero ──────────────────────────────────────────── */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 428,
        background: '#f5f6f6', borderRadius: '0 0 32px 32px', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', bottom: 24, left: 24, right: 24,
          display: 'flex', flexDirection: 'column', gap: 24,
        }}>
          {/* Icon */}
          <div style={{
            width: 48, height: 48, borderRadius: 30,
            background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
            overflow: 'hidden', flexShrink: 0,
          }}>
            <img src={detalleGastoRestaurante} alt="" style={{ width: 40, height: 40, objectFit: 'cover', borderRadius: 12 }} />
          </div>

          {/* Amount + Name + Status */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, fontFamily: 'var(--font-display)', fontWeight: 600, lineHeight: 1.1, color: 'var(--text-primary)' }}>
              <span style={{ fontSize: 60, letterSpacing: '-1.5px' }}>{fmt(tx.importe)}</span>
              <span style={{ fontSize: 48, letterSpacing: '-1.2px', paddingBottom: 2 }}>€</span>
            </div>

            <p style={{ fontFamily: 'var(--font-body)', fontSize: 16, fontWeight: 700, lineHeight: 1.5, color: 'var(--text-primary)' }}>
              {tx.nombre}
            </p>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              {/* Status pill — Confirmado */}
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 4,
                height: 28, padding: '4px 8px', borderRadius: 16,
                border: '1px solid #108755', background: 'white',
              }}>
                <IconCheck size={16} color="#108755" />
                <span style={{ fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 700, color: '#108755', letterSpacing: '0.36px', textTransform: 'uppercase' }}>
                  Confirmado
                </span>
              </div>

              {/* Date */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--text-primary)', whiteSpace: 'nowrap' }}>
                  {tx.fecha} 2026
                </span>
                <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--text-primary)', flexShrink: 0 }} />
                <span style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--text-primary)', whiteSpace: 'nowrap' }}>
                  10:00
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Header overlay ────────────────────────────────── */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 118, display: 'flex', flexDirection: 'column', zIndex: 2 }}>
        <div style={{ height: 54 }} />
        <div style={{ height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingLeft: 8, paddingRight: 16 }}>
          <button
            className="icon-btn"
            style={{ background: 'transparent' }}
            onClick={() => goBack(prevScreen)}
          >
            <IconChevronLeft size={24} color="var(--text-primary)" />
          </button>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: 18, fontWeight: 400, lineHeight: 1.5, color: 'var(--text-primary)' }}>
            Detalle del gasto
          </span>
          <div style={{ width: 40 }} />
        </div>
      </div>

      {/* ── Data section ──────────────────────────────────── */}
      <div style={{ position: 'absolute', top: 428, left: 0, right: 0, padding: '32px 24px' }}>
        <DataRow label="Tipo de beneficio" value="Tarjeta restaurante" />
        <DataRow label="Pagado desde beneficio flexible">
          <div style={{ display: 'flex', gap: 4, alignItems: 'center', fontFamily: 'var(--font-body)', fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>
            <span>{fmt(tx.importe)}</span>
            <span>€</span>
          </div>
        </DataRow>
        {tx.ahorro != null && (
          <DataRow label="Has ahorrado">
            <div style={{ display: 'flex', gap: 4, alignItems: 'center', fontFamily: 'var(--font-body)', fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>
              <span>{fmt(tx.ahorro)}</span>
              <span>€</span>
            </div>
          </DataRow>
        )}
      </div>

      {/* ── Bottom — ¿Algo anda mal? ───────────────────────── */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '24px 24px 32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span className="t-h-sm" style={{ color: 'var(--text-primary)' }}>¿Algo anda mal? </span>
            <span className="t-body-md" style={{ color: 'var(--text-primary)' }}>Contacta con soporte</span>
          </div>
          <IconChevronRight size={24} color="var(--text-primary)" />
        </div>
      </div>

    </div>
  )
}

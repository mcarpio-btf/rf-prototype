import { useApp } from '../context/AppContext'
import { IconChevronLeft, IconCheck, IconX, IconClock, IconChevronRight } from '../components/Icons'
import detalleGastoRestaurante from '../assets/detalleGastoRestaurante.png'
import detalleGastoRecarga from '../assets/detalleGastoRecarga.png'

function fmt(n) {
  return Math.abs(n).toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

const ESTADO_CONFIG = {
  Confirmado: { Icon: IconCheck, color: '#108755', label: 'Confirmado' },
  Pendiente:  { Icon: IconClock, color: '#ba5a22', label: 'Pendiente'  },
  Rechazado:  { Icon: IconX,     color: '#da1e28', label: 'Rechazado'  },
}

export default function PocketDetalleGastoScreen() {
  const { selectedPocketTx, prevScreen, goBack } = useApp()
  const tx = selectedPocketTx
  if (!tx) return null

  const isRecarga = tx.tipo === 'recarga'
  const cfg = ESTADO_CONFIG[tx.estado] ?? ESTADO_CONFIG.Confirmado
  const { Icon, color, label } = cfg

  return (
    <div className="screen" style={{ background: 'var(--surface)', overflow: 'hidden' }}>

      {/* ── Hero ─────────────────────────────────────────── */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 428,
        background: '#f5f6f6', borderRadius: '0 0 32px 32px', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', bottom: 24, left: 24, right: 24,
          display: 'flex', flexDirection: 'column', gap: 16,
        }}>
          {/* Icon */}
          <div style={{
            width: 48, height: 48, borderRadius: '50%',
            background: isRecarga
              ? 'linear-gradient(180deg, #0f1c14 0%, #333e37 52%)'
              : 'white',
            border: isRecarga ? 'none' : '1px solid var(--outline-subtle)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            overflow: 'hidden', flexShrink: 0,
          }}>
            <img
              src={isRecarga ? detalleGastoRecarga : detalleGastoRestaurante}
              alt=""
              style={{ width: isRecarga ? 40 : 32, height: isRecarga ? 40 : 32, objectFit: 'cover' }}
            />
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
              {/* Status pill */}
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 4,
                height: 28, padding: '4px 8px', borderRadius: 16,
                border: `1px solid ${color}`, background: 'white',
              }}>
                <Icon size={16} color={color} />
                <span style={{ fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 700, color, letterSpacing: '0.36px', textTransform: 'uppercase' }}>
                  {label}
                </span>
              </div>
              {/* Date */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--text-primary)', whiteSpace: 'nowrap' }}>
                  {tx.fecha} 2026
                </span>
                <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--text-primary)', flexShrink: 0 }} />
                <span style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--text-primary)', whiteSpace: 'nowrap' }}>
                  9:00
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
          <button className="icon-btn" style={{ background: 'transparent' }} onClick={() => goBack(prevScreen)}>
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
        <div style={{ paddingTop: 16, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: 16, fontWeight: 400, lineHeight: 1.5, color: 'var(--text-primary)' }}>
              Tipo de beneficio
            </span>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: 16, fontWeight: 700, lineHeight: 1.5, color: 'var(--text-primary)' }}>
              Tarjeta restaurante
            </span>
          </div>
          <div className="divider" />

          {tx.ahorro != null && (
            <>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: 16, fontWeight: 400, lineHeight: 1.5, color: 'var(--text-primary)' }}>
                  Has ahorrado
                </span>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: 16, fontWeight: 700, lineHeight: 1.5, color: '#108755' }}>
                  {fmt(tx.ahorro)} €
                </span>
              </div>
              <div className="divider" />
            </>
          )}

          {tx.estado === 'Rechazado' && (
            <div style={{
              padding: 16, borderRadius: 12, border: '1px solid #da1e28',
              display: 'flex', flexDirection: 'column', gap: 4,
            }}>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 700, color: '#da1e28' }}>
                Transacción rechazada
              </span>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: 14, lineHeight: 1.5, color: 'var(--text-primary)' }}>
                Comercio no admitido: la transacción ha sido rechazada porque el comercio no está afiliado al beneficio activo.
              </span>
            </div>
          )}
        </div>
      </div>

      {/* ── Bottom ────────────────────────────────────────── */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '24px 24px 32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span className="t-h-sm" style={{ color: 'var(--text-primary)' }}>¿Algo anda mal?</span>
            <span className="t-body-md" style={{ color: 'var(--text-primary)' }}>Contacta con soporte</span>
          </div>
          <IconChevronRight size={24} color="var(--text-primary)" />
        </div>
      </div>
    </div>
  )
}

import { useApp } from '../context/AppContext'
import iconHomeRestaurante from '../assets/iconHomeRestaurante.png'
import recargaTarjetaitem from '../assets/recargaTarjetaitem.png'

function fmt(n) {
  const abs = Math.abs(n)
  const s = abs.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  return n < 0 ? `-${s}` : s
}

const ESTADO_COLOR = {
  Confirmado: 'var(--text-primary)',
  Pendiente:  'var(--text-disabled)',
  Rechazado:  'var(--error)',
}

export default function TransaccionItem({ id, nombre, tipo, estado, fecha, importe, ahorro, isLast }) {
  const { navigate, setSelectedTransactionId } = useApp()

  const iconSrc = tipo === 'recarga' ? recargaTarjetaitem : iconHomeRestaurante
  const color   = ESTADO_COLOR[estado] ?? 'var(--text-primary)'

  function handleClick() {
    setSelectedTransactionId(id)
    navigate('detalle-gasto')
  }

  return (
    <div
      className="tx-item"
      onClick={handleClick}
      style={{ cursor: 'pointer', ...(isLast ? { borderBottom: 'none' } : {}) }}
    >
      <div className="tx-row">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 0 }}>
          <img
            src={iconSrc}
            alt={nombre}
            style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }}
          />
          <span
            className="t-body-sm"
            style={{ fontWeight: 700, color, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
          >
            {nombre}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 3, flexShrink: 0 }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 600, lineHeight: '120%', letterSpacing: '0.2px', color }}>
            {fmt(importe)}
          </span>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 600, color }}>€</span>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="t-label" style={{ color: 'var(--text-subtle)' }}>{fecha}</span>
        {ahorro != null && (
          <span className="t-body-sm" style={{ fontWeight: 700, color: '#108755' }}>
            Has ahorrado {fmt(ahorro)} €
          </span>
        )}
      </div>
    </div>
  )
}

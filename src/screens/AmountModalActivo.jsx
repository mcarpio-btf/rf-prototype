import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { IconX } from '../components/Icons'
import NumericKeyboard from '../components/NumericKeyboard'

const LIMIT = 220

export default function AmountModalActivo() {
  const {
    previsionModalMonth, previsionModalClosing, closePrevisionModal,
    saveAmountActivo, showToast, previsionAmounts, PREVISION_PROXIMAS,
  } = useApp()

  const month = PREVISION_PROXIMAS.find(m => m.key === previsionModalMonth)
  const existingCents = Math.round((previsionAmounts[previsionModalMonth] || 0) * 100)

  const [rawInput, setRawInput] = useState(existingCents > 0 ? String(existingCents) : '')
  const [saving, setSaving]     = useState(false)

  const cents    = rawInput ? parseInt(rawInput, 10) : 0
  const euros    = cents / 100
  const isOver   = euros > LIMIT
  const canSave  = euros > 0 && !isOver && !saving

  function handleKey(k) {
    if (saving) return
    setRawInput(prev => {
      const next = prev + k
      if (next.length > 5) return prev
      return next
    })
  }

  function handleBackspace() {
    if (saving) return
    setRawInput(prev => prev.slice(0, -1))
  }

  async function handleSave() {
    if (!canSave) return
    setSaving(true)
    closePrevisionModal()
    const { toastType, message } = await saveAmountActivo(previsionModalMonth, euros)
    showToast(toastType, message)
    setSaving(false)
  }

  const formatted = formatCents(cents)
  const amountColor = isOver ? 'var(--error)' : '#0F1C14'

  return (
    <div
      className={`modal-overlay${previsionModalClosing ? ' closing' : ''}`}
      onClick={closePrevisionModal}
    >
      {/* X button */}
      <button
        onClick={closePrevisionModal}
        style={{
          position: 'absolute', top: 39, right: 24,
          width: 40, height: 40, borderRadius: 20,
          background: '#F5F6F6',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 210, flexShrink: 0,
        }}
      >
        <IconX size={20} color="#0F1C14" />
      </button>

      <div className="modal-sheet" onClick={e => e.stopPropagation()}>
        <div
          className="modal-content"
          style={{ padding: '24px 24px 32px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}
        >
          {/* Month title */}
          <h2
            style={{
              fontFamily: 'Obviously', fontSize: 32, fontWeight: 470,
              lineHeight: '110%', letterSpacing: '-0.32px',
              color: '#0F1C14', textAlign: 'center', margin: 0,
            }}
          >
            {month?.label ?? ''}
          </h2>

          {/* € left + amount + help text */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8 }}>
              <span
                style={{
                  fontFamily: 'Obviously', fontSize: 48, fontWeight: 470,
                  lineHeight: '110%', letterSpacing: '-1.2px',
                  color: amountColor, paddingBottom: 4,
                }}
              >
                €
              </span>
              <span
                style={{
                  fontFamily: 'Obviously', fontSize: 60, fontWeight: 470,
                  lineHeight: '110%', letterSpacing: '-1.5px',
                  color: amountColor,
                }}
              >
                {formatted}
              </span>
            </div>

            <p className="t-body-sm" style={{ color: '#6F7772', textAlign: 'center' }}>
              {isOver
                ? <span style={{ color: 'var(--error)' }}>Importe máximo permitido: 220,00 €</span>
                : <>Límite mensual: <strong>220,00 €</strong></>
              }
            </p>
          </div>

          {/* Save button */}
          <button
            className={`btn-primary${!canSave ? ' disabled' : ''}`}
            disabled={!canSave}
            onClick={handleSave}
            style={{ height: 48, fontSize: 16, gap: 8 }}
          >
            {saving
              ? <><div className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} />Guardando...</>
              : 'Guardar recarga'
            }
          </button>
        </div>

        <NumericKeyboard onKey={handleKey} onBackspace={handleBackspace} />
      </div>
    </div>
  )
}

function formatCents(cents) {
  if (!cents) return '0,00'
  return (cents / 100).toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

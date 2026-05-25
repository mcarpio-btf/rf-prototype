import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { IconX, IconCheck } from '../components/Icons'
import NumericKeyboard from '../components/NumericKeyboard'

export default function AmountModal({ previsionMode = false }) {
  const {
    modalMonth, modalClosing, closeModal, saveAmount, showToast,
    FISCAL_MONTHS, amounts, LIMIT_MONTHLY,
    previsionModalMonth, previsionModalClosing, closePrevisionModal,
    saveAmountActivo, previsionAmounts, PREVISION_PROXIMAS,
  } = useApp()

  const activeKey     = previsionMode ? previsionModalMonth  : modalMonth
  const activeClosing = previsionMode ? previsionModalClosing : modalClosing
  const activeClose   = previsionMode ? closePrevisionModal   : closeModal
  const months        = previsionMode ? PREVISION_PROXIMAS    : FISCAL_MONTHS
  const allAmounts    = previsionMode ? previsionAmounts      : amounts

  const month = months.find(m => m.key === activeKey)
  const isFiscalYear = month?.fiscal ?? true
  const existingCents = Math.round((allAmounts[activeKey] || 0) * 100)

  const [rawInput, setRawInput] = useState(existingCents > 0 ? String(existingCents) : '')
  const [applyAll, setApplyAll] = useState(false)
  const [saving,   setSaving]   = useState(false)

  const cents   = rawInput ? parseInt(rawInput, 10) : 0
  const euros   = cents / 100
  const isOver  = euros > LIMIT_MONTHLY
  const canSave = !isOver && !saving

  const activeMonthIdx = months.findIndex(m => m.key === activeKey)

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
    activeClose()
    const { toastType, message } = previsionMode
      ? await saveAmountActivo(activeKey, euros, applyAll)
      : await saveAmount(activeKey, euros, applyAll)
    showToast(toastType, message)
    setSaving(false)
  }

  const formatted = formatCents(cents)
  const amountColor = isOver ? 'var(--error)' : '#0F1C14'

  return (
    <div
      className={`modal-overlay${activeClosing ? ' closing' : ''}`}
      onClick={activeClose}
    >
      {/* X button — top-right, outside the white sheet */}
      <button
        onClick={activeClose}
        style={{
          position: 'absolute',
          top: 39,
          right: 24,
          width: 40,
          height: 40,
          borderRadius: 20,
          background: '#F5F6F6',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 210,
          flexShrink: 0,
        }}
      >
        <IconX size={20} color="#0F1C14" />
      </button>

      {/* Sheet — white content + keyboard animate together as one unit */}
      <div className="modal-sheet" onClick={e => e.stopPropagation()}>

        {/* White area — own border-radius, own padding, no overflow: hidden */}
        <div
          className="modal-content"
          style={{
            padding: '24px 24px 32px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 24,
          }}
        >
          {/* Month title */}
          <h2
            style={{
              fontFamily: 'Obviously',
              fontSize: 32,
              fontWeight: 470,
              lineHeight: '110%',
              letterSpacing: '-0.32px',
              color: '#0F1C14',
              textAlign: 'center',
              margin: 0,
            }}
          >
            {month?.label ?? ''}
          </h2>

          {/* Amount + help text — 16px between them */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
            <div className="amount-display" style={{ justifyContent: 'center' }}>
              <span className="amount-num" style={{ color: amountColor }}>
                {formatted}
              </span>
              <span className="amount-currency" style={{ color: amountColor }}>
                €
              </span>
            </div>

            <p className="t-body-sm" style={{ color: '#6F7772', textAlign: 'center', paddingTop: 24 }}>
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

          {/* Checkbox — shown for ALL months */}
          <div
            className="checkbox-row"
            style={{ width: '100%' }}
            onClick={() => setApplyAll(v => !v)}
          >
            <div className={`checkbox-box${applyAll ? ' checked' : ''}`}>
              {applyAll && <IconCheck size={14} color="white" />}
            </div>
            <p className="t-body-sm" style={{ color: '#0F1C14', lineHeight: 1.4 }}>
              {isFiscalYear
                ? 'Aplicar el mismo importe a los meses restantes del año fiscal'
                : 'Aplicar el mismo importe a los meses del nuevo año fiscal 2027'
              }
            </p>
          </div>
        </div>

        {/* iOS keyboard — full width, no horizontal padding */}
        <NumericKeyboard onKey={handleKey} onBackspace={handleBackspace} />
      </div>
    </div>
  )
}

function formatCents(cents) {
  if (!cents) return '0,00'
  const euros = cents / 100
  return euros.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

import { useApp } from '../context/AppContext'
import SkeletonScreen from '../components/SkeletonScreen'
import { IconPencil, IconChevronLeft } from '../components/Icons'
import tarjetaRestaurante from '../assets/TarjetaRestaurante.png'

function formatAmount(val) {
  return val.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €'
}

export default function RechargeScreen({ showChips = false }) {
  const {
    goBack, amounts, openModal, isLoading, loadingType,
    FISCAL_MONTHS, selectedBenefit, LIMIT_MONTHLY,
    // prevision flow
    previsionAmounts, previsionTab, setPrevisionTab,
    openPrevisionModal, PREVISION_PROXIMAS, PREVISION_PASADAS,
  } = useApp()

  const benefitLabel = selectedBenefit === 'restaurante' ? 'tarjeta restaurante' : 'tarjeta restaurante'
  const showSkeleton = isLoading && loadingType === 'save'

  const backTarget = showChips ? 'restaurante-activado' : 'home'

  return (
    <div className="screen" style={{ background: 'var(--surface)' }}>

      {/* Top nav */}
      <div
        style={{
          background: 'var(--accent-quinary-light)',
          paddingTop: 48, paddingBottom: 24,
        }}
      >
        <div
          style={{
            display: 'flex', alignItems: 'center', height: 48,
            padding: '0 16px', position: 'relative',
          }}
        >
          <button
            className="icon-btn"
            style={{ background: 'transparent' }}
            onClick={() => goBack(backTarget)}
          >
            <IconChevronLeft size={24} color="var(--text-primary)" />
          </button>
          <span
            className="t-body-lg"
            style={{
              position: 'absolute', left: '50%', transform: 'translateX(-50%)',
              color: 'var(--text-primary)', whiteSpace: 'nowrap',
            }}
          >
            Recarga de saldo
          </span>
        </div>
      </div>

      {/* Hero */}
      <div
        className="hero-gradient"
        style={{ padding: '32px 24px', display: 'flex', flexDirection: 'column', gap: 24 }}
      >
        <img
          src={tarjetaRestaurante}
          alt="Tarjeta restaurante"
          style={{ width: 48, height: 48, borderRadius: 12, objectFit: 'cover', flexShrink: 0 }}
        />
        <h1 className="t-display-sm" style={{ color: 'var(--text-primary)', lineHeight: 1.05 }}>
          Planifica tus recargas de tarjeta restaurante
        </h1>
        <p className="t-body-md" style={{ color: 'var(--text-variant)' }}>
          Asigna un importe de hasta{' '}
          <strong>{LIMIT_MONTHLY.toLocaleString('es-ES', { minimumFractionDigits: 2 })} €</strong>{' '}
          para cada periodo.
        </p>
      </div>

      {/* Chip filter — only in activo flow */}
      {showChips && (
        <div style={{ padding: '24px 24px 0' }}>
          <div className="chip-group">
            <button
              className={`chip${previsionTab === 'proximas' ? ' active' : ''}`}
              onClick={() => setPrevisionTab('proximas')}
            >
              Próximas recargas
            </button>
            <button
              className={`chip${previsionTab === 'pasadas' ? ' active' : ''}`}
              onClick={() => setPrevisionTab('pasadas')}
            >
              Recargas pasadas
            </button>
          </div>
        </div>
      )}

      {/* Month list */}
      {showSkeleton ? (
        <SkeletonScreen />
      ) : showChips ? (
        /* ── Activo flow list ── */
        <div style={{ padding: '24px 24px 40px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          {previsionTab === 'proximas' ? (
            PREVISION_PROXIMAS.map(m => (
              <MonthCard
                key={m.key}
                month={m}
                amount={previsionAmounts[m.key] ?? 0}
                editable={m.editable}
                onEdit={() => openPrevisionModal(m.key)}
              />
            ))
          ) : (
            <>
              <p className="t-body-sm" style={{ color: 'var(--text-subtle)' }}>
                Las siguientes cuotas no pueden editarse porque ya han sido descontadas de tu nómina.
              </p>
              {PREVISION_PASADAS.map(m => (
                <MonthCard
                  key={m.key}
                  month={m}
                  amount={previsionAmounts[m.key] ?? 0}
                  editable={false}
                  disabled={true}
                />
              ))}
            </>
          )}
        </div>
      ) : (
        /* ── First-config flow list ── */
        <div style={{ padding: '24px 24px 40px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          {FISCAL_MONTHS.map(m => (
            <MonthCard
              key={m.key}
              month={m}
              amount={amounts[m.key]}
              editable={true}
              onEdit={() => openModal(m.key)}
            />
          ))}
        </div>
      )}

    </div>
  )
}

function MonthCard({ month, amount, editable = true, onEdit, disabled = false }) {
  const hasAmount = amount > 0

  if (disabled) {
    return (
      <div
        style={{
          display: 'flex', width: '100%', padding: 16,
          flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
          borderRadius: 20,
          background: 'var(--Color-Surfaces-Containers-surfaceContainerNeutral, #F5F6F6)',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%' }}>
          <p className="t-body-md" style={{ flex: 1, color: 'var(--text-subtle)', fontWeight: 500 }}>
            {month.label}
          </p>
          <span
            style={{
              fontFamily: 'Obviously', fontSize: 24, fontStyle: 'normal',
              fontWeight: 470, lineHeight: '110%', letterSpacing: '-0.36px',
              color: '#6F7772',
            }}
          >
            {formatAmount(amount)}
          </span>
        </div>
      </div>
    )
  }

  return (
    <div className="card-sm" style={{ padding: '14px 16px 14px 20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <p className="t-body-md" style={{ flex: 1, color: 'var(--text-primary)', fontWeight: 500 }}>
          {month.label}
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
          <span
            style={{
              fontFamily: 'Obviously', fontSize: 24, fontStyle: 'normal',
              fontWeight: 470, lineHeight: '110%', letterSpacing: '-0.36px',
              textAlign: 'right',
              color: hasAmount ? '#00804C' : '#6F7772',
            }}
          >
            {formatAmount(amount)}
          </span>
          {editable && onEdit && (
            <button
              className="icon-btn-sm"
              style={{ background: 'var(--surface-variable)', borderRadius: 12 }}
              onClick={onEdit}
            >
              <IconPencil size={16} color="var(--text-primary)" />
            </button>
          )}
        </div>
      </div>

      {month.deadline && (
        <div style={{ marginTop: 8 }}>
          <div className="pill-tag" style={{ width: '100%', textAlign: 'center' }}>
            {month.deadline}
          </div>
        </div>
      )}
    </div>
  )
}

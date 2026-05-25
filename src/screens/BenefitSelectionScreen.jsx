import { useState } from 'react'
import { useApp } from '../context/AppContext'
import Header from '../components/Header'

const BENEFITS = [
  { id: 'restaurante', label: 'Tarjeta restaurante' },
  { id: 'transporte',  label: 'Tarjeta transporte'  },
]

export default function BenefitSelectionScreen() {
  const { navigate, goBack, setSelectedBenefit, setIsLoading, setLoadingType } = useApp()
  const [selected, setSelected] = useState(null)

  const handleNext = () => {
    if (!selected) return
    setSelectedBenefit(selected)
    setIsLoading(true)
    setLoadingType('benefit')
    setTimeout(() => {
      setIsLoading(false)
      setLoadingType(null)
      navigate('recharge')
    }, 2000)
  }

  return (
    <div className="screen" style={{ background: 'white' }}>
      {/* Header with back arrow */}
      <Header showBack={true} onBack={() => goBack('home')} />

      {/* Heading */}
      <div style={{ padding: '112px 24px 0', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <h1 className="t-display-md" style={{ color: 'var(--text-primary)', lineHeight: 1.1 }}>
          Selecciona un beneficio
        </h1>
        <p className="t-body-md" style={{ color: 'var(--text-variant)', paddingTop: 8 }}>
          Selecciona un beneficio para iniciar la configuración de tus recargas.
        </p>
      </div>

      {/* Selection list */}
      <div style={{ padding: '40px 24px 0' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {BENEFITS.map((b, i) => (
            <div key={b.id}>
              <div
                className="selection-item"
                onClick={() => setSelected(b.id)}
              >
                <span className="t-body-md" style={{ color: 'var(--text-primary)' }}>
                  {b.label}
                </span>
                <div className={`radio-circle${selected === b.id ? ' selected' : ''}`} />
              </div>
              {i < BENEFITS.length - 1 && (
                <div className="divider" style={{ marginLeft: 0 }} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom action */}
      <div
        style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          padding: '24px 24px 40px',
          background: 'white',
        }}
      >
        <button
          className={`btn-primary${!selected ? ' disabled' : ''}`}
          disabled={!selected}
          onClick={handleNext}
          style={{ height: 56, fontSize: 16 }}
        >
          Siguiente
        </button>
      </div>
    </div>
  )
}

import { useApp } from '../context/AppContext'
import { IconArrowRight, IconX } from '../components/Icons'

// Figma asset URL (valid ~7 days from extraction)
const BG_IMG = 'https://www.figma.com/api/mcp/asset/1ff183de-5579-45a7-b00c-755cd7e47d9f'

export default function WelcomeScreen() {
  const { navigate, goBack } = useApp()

  return (
    <div
      className="screen"
      style={{
        position: 'relative',
        background: '#1a2e22',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: '24px 24px 40px',
        overflow: 'hidden',
      }}
    >
      {/* Background image */}
      <div
        style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url(${BG_IMG})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      {/* Gradient overlay */}
      <div
        style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(15,28,20,0) 20%, rgba(15,28,20,0.85) 100%)',
        }}
      />

      {/* X button top-right */}
      <button
        className="icon-btn"
        style={{
          position: 'absolute', top: 48, right: 24,
          background: 'rgba(255,255,255,0.5)',
          zIndex: 10,
        }}
        onClick={() => goBack('home')}
      >
        <IconX size={24} color="white" />
      </button>

      {/* Content bottom */}
      <div style={{ position: 'relative', zIndex: 5, display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, paddingBottom: 24 }}>
          <h1
            className="t-display-md"
            style={{ color: 'white' }}
          >
            Planifica tus recargas mensuales
          </h1>
          <p
            className="t-body-lg"
            style={{ color: 'white', opacity: 0.95, maxWidth: 300 }}
          >
            Configura el saldo que quieres para los próximos meses. Tus recargas se procesan en la nómina y estarán disponibles en el siguiente periodo.
          </p>
        </div>

        {/* Arrow CTA */}
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button
            className="icon-btn"
            style={{ background: 'var(--accent-primary)', width: 48, height: 48 }}
            onClick={() => navigate('benefit-selection')}
          >
            <IconArrowRight size={24} color="var(--fill-enabled)" />
          </button>
        </div>
      </div>
    </div>
  )
}

import { useApp } from '../context/AppContext'
import { IconChevronLeft } from '../components/Icons'
import detalleAcumulacion from '../assets/detalleAcumulacion.png'
import itemFeatureDetail1 from '../assets/itemFeatureDetail1.png'
import itemFeatureDetail2 from '../assets/itemFeatureDetail2.png'
import itemFeatureDetail3 from '../assets/itemFeatureDetail3.png'
import itemFeatureDetail4 from '../assets/itemFeatureDetail4.png'
import itemFeatureDetail5 from '../assets/itemFeatureDetail5.png'

const INFO_ROWS = [
  {
    img: itemFeatureDetail1,
    text: 'Solo se descontará de tu nómina hasta el importe máximo permitido por ley cada mes.',
  },
  {
    img: itemFeatureDetail2,
    text: 'Ese importe es de 220,00 € para restaurante y 136,36 € para transporte.',
  },
  {
    img: itemFeatureDetail3,
    text: 'No hay límite de acumulación y el saldo no caduca mientras tu tarjeta esté activa.',
  },
  {
    img: itemFeatureDetail4,
    text: 'Puedes desactivar o volver a activar esta opción cuando quieras.',
  },
  {
    img: itemFeatureDetail5,
    text: 'Ten en cuenta que los cambios solo se aplican si se realizan antes de la fecha de recarga del saldo.',
  },
]

export default function DetalleAcumulacion() {
  const { goBack } = useApp()

  return (
    <div className="screen" style={{ background: 'var(--surface)', overflowY: 'auto', overflowX: 'hidden', scrollbarWidth: 'none' }}>

      {/* Header */}
      <div style={{ position: 'sticky', top: 0, background: 'var(--surface)', zIndex: 2, height: 118, display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
        <div style={{ height: 54 }} />
        <div style={{ height: 64, display: 'flex', alignItems: 'center', paddingLeft: 8, paddingRight: 16 }}>
          <button className="icon-btn" style={{ background: 'transparent' }} onClick={() => goBack('configuracion-acumulacion')}>
            <IconChevronLeft size={24} color="var(--text-primary)" />
          </button>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: 18, fontWeight: 400, lineHeight: 1.5, color: 'var(--text-primary)', flex: 1, textAlign: 'center' }}>
            Acumulación de saldo
          </span>
          <div style={{ width: 40 }} />
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '32px 24px 48px', display: 'flex', flexDirection: 'column', gap: 32, alignItems: 'left' }}>

        {/* Illustration */}
        <img src={detalleAcumulacion} alt="¿Cómo funciona la acumulación de saldo?" style={{ width: 76, height: 76, objectFit: 'contain' }} />

        {/* Title + subtitle */}
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <h2 className="t-h-md" style={{ color: 'var(--text-primary)', textAlign: 'left' }}>¿Cómo funciona la acumulación de saldo?</h2>
          <p className="t-body-md" style={{ color: 'var(--text-variant)', textAlign: 'left', lineHeight: 1.6 }}>
            Podrás acumular el importe que no utilices para gastarlo en los siguientes periodos.
          </p>
        </div>

        {/* Info rows */}
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column' }}>
          {INFO_ROWS.map(({ img, text }, i) => (
            <div
              key={i}
              style={{
                display: 'flex', alignItems: 'flex-start', gap: 16,
                padding: '20px 0',
                borderBottom: i < INFO_ROWS.length - 1 ? '1px solid var(--outline-subtle)' : 'none',
              }}
            >
              <div style={{
                flexShrink: 0, width: 40, height: 40, borderRadius: 20,
                background: '#F5F6F6',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <img src={img} alt="" style={{ width: 24, height: 24, objectFit: 'contain' }} />
              </div>
              <p className="t-body-md" style={{ color: 'var(--text-primary)', lineHeight: 1.6, paddingTop: 8 }}>
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

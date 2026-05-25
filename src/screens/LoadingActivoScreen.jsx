import { useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { IconChevronLeft, IconMenu } from '../components/Icons'
import tarjetaRestaurante from '../assets/TarjetaRestaurante.png'

function Skeleton({ width, height, radius = 8 }) {
  return (
    <div
      className="skeleton"
      style={{ width, height, borderRadius: radius, flexShrink: 0 }}
    />
  )
}

export default function LoadingActivoScreen() {
  const { navigate } = useApp()

  useEffect(() => {
    const t = setTimeout(() => navigate('restaurante-activado'), 2000)
    return () => clearTimeout(t)
  }, [navigate])

  return (
    <div className="screen" style={{ background: 'var(--surface)', overflow: 'hidden' }}>
      {/* Hero skeleton */}
      <div
        style={{
          width: '100%', height: 364,
          background: '#1a2b20',
          position: 'relative', flexShrink: 0,
          display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
          padding: '24px',
          borderBottomLeftRadius: 0, borderBottomRightRadius: 0,
        }}
      >
        {/* Header overlay */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 96, display: 'flex', alignItems: 'flex-end', padding: '0 16px 8px 8px' }}>
          <button className="icon-btn" style={{ background: 'rgba(255,255,255,0.1)' }}>
            <IconChevronLeft size={24} color="white" />
          </button>
          <span className="t-body-lg" style={{ flex: 1, textAlign: 'center', color: 'white' }}>Tarjeta restaurante</span>
          <button className="icon-btn" style={{ background: 'transparent' }}>
            <IconMenu size={28} color="white" />
          </button>
        </div>
        {/* Amount skeletons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Skeleton width={160} height={20} radius={6} />
          <Skeleton width={200} height={56} radius={8} />
          <Skeleton width={120} height={36} radius={32} />
        </div>
      </div>

      {/* heroSelect skeleton */}
      <div style={{ background: 'var(--accent-quinary-light)', padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Skeleton width={140} height={20} />
        <Skeleton width={100} height={28} />
      </div>

      {/* Content skeleton */}
      <div style={{ padding: '32px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <Skeleton width={160} height={18} />
          <Skeleton width={60} height={18} />
        </div>
        <div className="divider" />
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <Skeleton width={120} height={18} />
          <Skeleton width={60} height={18} />
        </div>
        <div className="divider" />
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <Skeleton width={140} height={18} />
          <Skeleton width={80} height={18} />
        </div>

        <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <Skeleton width={180} height={24} />
          {[1, 2].map(i => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <Skeleton width={32} height={32} radius={16} />
                <Skeleton width={180} height={16} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <Skeleton width={80} height={14} />
                <Skeleton width={60} height={14} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

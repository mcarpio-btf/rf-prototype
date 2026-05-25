/* Loading skeleton that shows while saving a recharge */
export default function SkeletonScreen() {
  return (
    <div
      style={{
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        marginTop: '16px',
      }}
    >
      {[1, 2, 3].map(i => (
        <div
          key={i}
          className="skeleton"
          style={{ height: 84, borderRadius: 20, width: '100%' }}
        />
      ))}
    </div>
  )
}

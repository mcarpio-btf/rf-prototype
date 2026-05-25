import { useApp } from '../context/AppContext'
import { IconCheckCircle, IconWarning } from './Icons'

export default function Toast() {
  const { toast, toastHiding } = useApp()
  if (!toast) return null

  const isSuccess = toast.type === 'success'

  return (
    <div className={`toast${toastHiding ? ' hiding' : ''}`}>
      <div style={{ flexShrink: 0 }}>
        {isSuccess
          ? <IconCheckCircle size={24} color="#00804C" />
          : <IconWarning size={24} color="#7c4b00" />
        }
      </div>
      <span
        className="t-body-sm"
        style={{ flex: 1, color: 'var(--text-primary)', fontWeight: 400 }}
      >
        {toast.message}
      </span>
    </div>
  )
}

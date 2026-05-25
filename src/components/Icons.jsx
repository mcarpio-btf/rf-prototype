/* SVG icons matching Figma layers */

export function IconChevronLeft({ size = 24, color = '#0f1c14' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M15 18L9 12L15 6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

export function IconX({ size = 24, color = '#0f1c14' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M18 6L6 18M6 6L18 18" stroke={color} strokeWidth="2" strokeLinecap="round"/>
    </svg>
  )
}

export function IconArrowRight({ size = 24, color = '#0f1c14' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

export function IconPencil({ size = 24, color = '#0f1c14' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M15.232 5.232l3.536 3.536M9 11l6.536-6.536a2 2 0 012.828 2.828L11.828 13.828A2 2 0 0110.414 14H8v-2.414a2 2 0 01.586-1.414z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M5 19h14" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}

export function IconMenu({ size = 32, color = '#0f1c14' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <rect x="6" y="9" width="20" height="2" rx="1" fill={color}/>
      <rect x="6" y="15" width="20" height="2" rx="1" fill={color}/>
      <rect x="6" y="21" width="20" height="2" rx="1" fill={color}/>
    </svg>
  )
}

export function IconArrowUpRight({ size = 24, color = '#ffffff' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M7 17L17 7M17 7H7M17 7V17" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

export function IconCheck({ size = 16, color = '#0f1c14' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path d="M3 8L6.5 11.5L13 5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

export function IconBackspace({ size = 24, color = '#0f1c14' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M22 7H9L2 12l7 5h13V7z" stroke={color} strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M14 10l4 4M18 10l-4 4" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}

export function IconClock({ size = 32, color = '#0f1c14' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="11" stroke={color} strokeWidth="1.5"/>
      <path d="M16 9v7l4 3" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}

export function IconBowl({ size = 32, color = '#0f1c14' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <path d="M7 17c0 5 3.134 9 9 9s9-4 9-9H7z" fill={color}/>
      <path d="M5 17h22" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M13 9c0-2 2-3 2-5M17 9c0-2 2-3 2-5" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M16 26v2" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}

export function IconCheckCircle({ size = 20, color = '#0f1c14' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="9" stroke={color} strokeWidth="1.5"/>
      <path d="M6 10l3 3 5-5" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

export function IconWarning({ size = 20, color = '#7c4b00' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <path d="M10 3L18 17H2L10 3z" stroke={color} strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M10 9v4" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="10" cy="14.5" r="0.75" fill={color}/>
    </svg>
  )
}

export function IconHome({ size = 24, color = '#939995' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M3 9.5L12 3L21 9.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" stroke={color} strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M9 21V12h6v9" stroke={color} strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  )
}

export function IconStar({ size = 24, color = '#939995' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke={color} strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  )
}

export function IconPeople({ size = 24, color = '#939995' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="9" cy="7" r="3" stroke={color} strokeWidth="1.5"/>
      <path d="M3 19c0-3.314 2.686-5 6-5s6 1.686 6 5" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="18" cy="7" r="2.5" stroke={color} strokeWidth="1.5"/>
      <path d="M22 19c0-2.761-1.79-4-4-4" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}

export function IconBus({ size = 24, color = '#0f1c14' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="3" y="5" width="18" height="13" rx="2" stroke={color} strokeWidth="1.5"/>
      <path d="M3 10h18" stroke={color} strokeWidth="1.5"/>
      <path d="M8 18v2M16 18v2" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="7.5" cy="14.5" r="1" fill={color}/>
      <circle cx="16.5" cy="14.5" r="1" fill={color}/>
      <path d="M3 7h18" stroke={color} strokeWidth="1.5"/>
    </svg>
  )
}

export function IconChevronRight({ size = 24, color = '#0f1c14' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M9 18l6-6-6-6" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

export function IconInfo({ size = 20, color = '#0f1c14' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="9" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.1"/>
      <path d="M10 9v5" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="10" cy="6.5" r="0.75" fill={color}/>
    </svg>
  )
}

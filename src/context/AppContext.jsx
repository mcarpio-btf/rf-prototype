import { createContext, useContext, useState, useCallback } from 'react'

const FISCAL_MONTHS = [
  { key: 'apr26', label: 'Abril 2026',      fiscal: true,  deadline: 'Configura tu recarga antes del 19/03/2026' },
  { key: 'may26', label: 'Mayo 2026',       fiscal: true,  deadline: null },
  { key: 'jun26', label: 'Junio 2026',      fiscal: true,  deadline: null },
  { key: 'jul26', label: 'Julio 2026',      fiscal: true,  deadline: null },
  { key: 'aug26', label: 'Agosto 2026',     fiscal: true,  deadline: null },
  { key: 'sep26', label: 'Septiembre 2026', fiscal: true,  deadline: null },
  { key: 'oct26', label: 'Octubre 2026',    fiscal: true,  deadline: null },
  { key: 'nov26', label: 'Noviembre 2026',  fiscal: true,  deadline: null },
  { key: 'dec26', label: 'Diciembre 2026',  fiscal: true,  deadline: null },
  { key: 'jan27', label: 'Enero 2027',      fiscal: false, deadline: null },
  { key: 'feb27', label: 'Febrero 2027',    fiscal: false, deadline: null },
  { key: 'mar27', label: 'Marzo 2027',      fiscal: false, deadline: null },
  { key: 'apr27', label: 'Abril 2027',      fiscal: false, deadline: null },
]

const INITIAL_AMOUNTS = Object.fromEntries(FISCAL_MONTHS.map(m => [m.key, 0]))
const LIMIT_MONTHLY = 220
const LIMIT_ANNUAL  = 2640

// ── Prevision flow (activo) ──────────────────────────────
const PREVISION_PROXIMAS = [
  { key: 'p-apr26', label: 'Abril 2026',      fiscal: true,  deadline: 'Configura tu recarga antes del 19/03/2026' },
  { key: 'p-may26', label: 'Mayo 2026',       fiscal: true,  deadline: null },
  { key: 'p-jun26', label: 'Junio 2026',      fiscal: true,  deadline: null },
  { key: 'p-jul26', label: 'Julio 2026',      fiscal: true,  deadline: null },
  { key: 'p-aug26', label: 'Agosto 2026',     fiscal: true,  deadline: null },
  { key: 'p-sep26', label: 'Septiembre 2026', fiscal: true,  deadline: null },
  { key: 'p-oct26', label: 'Octubre 2026',    fiscal: true,  deadline: null },
  { key: 'p-nov26', label: 'Noviembre 2026',  fiscal: true,  deadline: null },
  { key: 'p-dec26', label: 'Diciembre 2026',  fiscal: true,  deadline: null },
  { key: 'p-jan27', label: 'Enero 2027',      fiscal: false, deadline: null },
  { key: 'p-feb27', label: 'Febrero 2027',    fiscal: false, deadline: null },
  { key: 'p-mar27', label: 'Marzo 2027',      fiscal: false, deadline: null },
  { key: 'p-apr27', label: 'Abril 2027',      fiscal: false, deadline: null },
]
const PREVISION_PASADAS = [
  { key: 'p-mar26', label: 'Marzo 2026'   },
  { key: 'p-feb26', label: 'Febrero 2026' },
  { key: 'p-ene26', label: 'Enero 2026'   },
]
const PREVISION_INITIAL_AMOUNTS = {
  'p-apr26': 220.00,
  'p-may26': 220.00,
  'p-jun26': 220.00,
  'p-jul26': 220.00,
  'p-aug26': 100.00,
  'p-sep26': 100.00,
  'p-oct26': 100.00,
  'p-nov26': 100.00,
  'p-dec26': 75.00,
  'p-jan27': 75.00,
  'p-feb27': 0.00,
  'p-mar27': 0.00,
  'p-apr27': 0.00,
  // pasadas
  'p-mar26': 110.00,
  'p-feb26': 0.00,
  'p-ene26': 55.00,
}

// ── Pocket flow — mock data ───────────────────────────────
export const POCKET_MOVIMIENTOS = [
  { id: 101, nombre: 'Cafe de la rue',              tipo: 'restaurante', estado: 'Confirmado', fecha: '15 abril',   importe: -15.00,  ahorro: 3.10  },
  { id: 102, nombre: 'Trattoria Luigui',            tipo: 'restaurante', estado: 'Confirmado', fecha: '06 abril',   importe: -28.60,  ahorro: 8.58  },
  { id: 103, nombre: 'Heladeria Toto Gelato',       tipo: 'restaurante', estado: 'Confirmado', fecha: '29 marzo',   importe: -8.20,   ahorro: 1.80  },
  { id: 104, nombre: 'Recarga tarjeta restaurante', tipo: 'recarga',     estado: 'Confirmado', fecha: '20 marzo',   importe: 110.00,  ahorro: null  },
  { id: 108, nombre: 'Saldo acumulado restaurante', tipo: 'acumulado',   estado: 'Confirmado', fecha: '20 marzo',   importe: 145.50,  ahorro: null  },
  { id: 105, nombre: 'GlovoApp',                    tipo: 'restaurante', estado: 'Confirmado', fecha: '28 febrero', importe: -74.50,  ahorro: 28.58 },
  { id: 106, nombre: 'Casa Manolo 2',               tipo: 'restaurante', estado: 'Pendiente',  fecha: '10 febrero', importe: -13.28,  ahorro: null  },
  { id: 107, nombre: 'Frutería Noviciado20',        tipo: 'restaurante', estado: 'Rechazado',  fecha: '2 febrero',  importe: -6.33,   ahorro: null  },
  { id: 109, nombre: 'Recarga tarjeta restaurante', tipo: 'recarga',     estado: 'Confirmado', fecha: '01 febrero', importe: 110.00,  ahorro: null  },
]

// ── Detalle de gasto — mock data ──────────────────────────
export const MOVIMIENTOS = [
  { id: 1, nombre: 'Cafe de la rue',              tipo: 'restaurante', estado: 'Confirmado', fecha: '15 marzo',      importe: -15.00,  ahorro: 3.10 },
  { id: 2, nombre: 'Trattoria Luigui',            tipo: 'restaurante', estado: 'Confirmado', fecha: '06 abril',      importe: -28.60,  ahorro: 8.58 },
  { id: 3, nombre: 'Heladeria Toto Gelatto',      tipo: 'restaurante', estado: 'Confirmado', fecha: '02 marzo',      importe: -8.20,   ahorro: 1.80 },
  { id: 4, nombre: 'Recarga tarjeta restaurante', tipo: 'recarga',     estado: 'Confirmado', fecha: '01 marzo',      importe: 110.00,  ahorro: null },
  { id: 5, nombre: 'GlovoApp',                    tipo: 'restaurante', estado: 'Confirmado', fecha: '28 febrero',    importe: -28.60,  ahorro: 8.58 },
  { id: 6, nombre: 'Casa Manolo 2',               tipo: 'restaurante', estado: 'Pendiente',  fecha: '10 febrero',    importe: -13.28,  ahorro: null },
  { id: 7, nombre: 'Frutería Noviciado20',        tipo: 'restaurante', estado: 'Rechazado',  fecha: '2 febrero',     importe: -6.33,   ahorro: null },
  { id: 8, nombre: 'Recarga tarjeta restaurante', tipo: 'recarga',     estado: 'Confirmado', fecha: '01 febrero',    importe: 110.00,  ahorro: null },
]

const AppContext = createContext(null)

export function AppProvider({ children }) {
  // Navigation
  const [screen, setScreen]         = useState('home')
  const [direction, setDirection]   = useState('forward')
  const [prevScreen, setPrevScreen] = useState(null)

  // First-config flow state
  const [selectedBenefit, setSelectedBenefit] = useState(null)
  const [amounts, setAmounts]     = useState(INITIAL_AMOUNTS)
  const [isLoading, setIsLoading] = useState(false)
  const [loadingType, setLoadingType] = useState(null)

  // First-config modal
  const [modalOpen, setModalOpen]       = useState(false)
  const [modalMonth, setModalMonth]     = useState(null)
  const [modalClosing, setModalClosing] = useState(false)

  // Toast
  const [toast, setToast]             = useState(null)
  const [toastHiding, setToastHiding] = useState(false)

  // ── Detalle de gasto state ───────────────────────────────
  const [selectedTransactionId, setSelectedTransactionId] = useState(null)

  // ── Prevision flow state ─────────────────────────────────
  const [previsionAmounts, setPrevisionAmounts] = useState(PREVISION_INITIAL_AMOUNTS)
  const [previsionTab, setPrevisionTab]         = useState('proximas')
  const [previsionModalOpen, setPrevisionModalOpen]       = useState(false)
  const [previsionModalMonth, setPrevisionModalMonth]     = useState(null)
  const [previsionModalClosing, setPrevisionModalClosing] = useState(false)

  // ── Pocket flow state ────────────────────────────────────
  const [pocketToggles, setPocketToggles]     = useState({ restaurante: true, transporte: false })
  const [selectedPocketTx, setSelectedPocketTx] = useState(null)

  /* ── Navigation ──────────────────────────────────────── */
  const navigate = useCallback((to, dir = 'forward') => {
    setDirection(dir)
    setPrevScreen(screen)
    setScreen(to)
  }, [screen])

  const goBack = useCallback((to) => {
    navigate(to, 'back')
  }, [navigate])

  /* ── Toast ───────────────────────────────────────────── */
  const showToast = useCallback((type, message, duration = 4000) => {
    setToastHiding(false)
    setToast({ type, message })
    setTimeout(() => {
      setToastHiding(true)
      setTimeout(() => setToast(null), 350)
    }, duration)
  }, [])

  /* ── First-config modal ──────────────────────────────── */
  const openModal = useCallback((monthKey) => {
    setModalMonth(monthKey)
    setModalClosing(false)
    setModalOpen(true)
  }, [])

  const closeModal = useCallback(() => {
    setModalClosing(true)
    setTimeout(() => {
      setModalOpen(false)
      setModalClosing(false)
      setModalMonth(null)
    }, 300)
  }, [])

  /* ── Prevision modal ─────────────────────────────────── */
  const openPrevisionModal = useCallback((monthKey) => {
    setPrevisionModalMonth(monthKey)
    setPrevisionModalClosing(false)
    setPrevisionModalOpen(true)
  }, [])

  const closePrevisionModal = useCallback(() => {
    setPrevisionModalClosing(true)
    setTimeout(() => {
      setPrevisionModalOpen(false)
      setPrevisionModalClosing(false)
      setPrevisionModalMonth(null)
    }, 300)
  }, [])

  /* ── Save recharge (first config) ───────────────────── */
  const saveAmount = useCallback((monthKey, value, applyAll) => {
    return new Promise(resolve => {
      setIsLoading(true)
      setLoadingType('save')
      setTimeout(() => {
        setIsLoading(false)
        setLoadingType(null)

        const selectedMonth = FISCAL_MONTHS.find(m => m.key === monthKey)
        const isFiscalYear  = selectedMonth?.fiscal ?? true
        const idx           = FISCAL_MONTHS.findIndex(m => m.key === monthKey)

        const targets = applyAll
          ? isFiscalYear
            ? FISCAL_MONTHS.filter((m, i) => m.fiscal && i >= idx)
            : FISCAL_MONTHS.filter(m => !m.fiscal)
          : FISCAL_MONTHS.filter(m => m.key === monthKey)

        setAmounts(prev => {
          const next = { ...prev }
          targets.forEach(m => { next[m.key] = value })
          return next
        })

        if (applyAll && isFiscalYear) {
          const newAmounts = { ...amounts }
          targets.forEach(m => { newAmounts[m.key] = value })
          const fiscalTotal = FISCAL_MONTHS
            .filter(m => m.fiscal)
            .reduce((sum, m) => sum + (newAmounts[m.key] || 0), 0)
          if (fiscalTotal > LIMIT_ANNUAL) {
            resolve({ toastType: 'warning', message: 'Has superado el límite fiscal anual de 2.640,00 €. Algunos meses se han ajustado.' })
            return
          }
        }

        resolve({ toastType: 'success', message: 'Recarga configurada correctamente.' })
      }, 2000)
    })
  }, [amounts])

  /* ── Save recharge (prevision flow) ─────────────────── */
  const saveAmountActivo = useCallback((monthKey, value, applyAll) => {
    return new Promise(resolve => {
      setIsLoading(true)
      setLoadingType('save')
      setTimeout(() => {
        setIsLoading(false)
        setLoadingType(null)

        const selectedMonth = PREVISION_PROXIMAS.find(m => m.key === monthKey)
        const isFiscalYear  = selectedMonth?.fiscal ?? true
        const idx           = PREVISION_PROXIMAS.findIndex(m => m.key === monthKey)

        const targets = applyAll
          ? isFiscalYear
            ? PREVISION_PROXIMAS.filter((m, i) => m.fiscal && i >= idx)
            : PREVISION_PROXIMAS.filter(m => !m.fiscal)
          : PREVISION_PROXIMAS.filter(m => m.key === monthKey)

        setPrevisionAmounts(prev => {
          const next = { ...prev }
          targets.forEach(m => { next[m.key] = value })
          return next
        })

        resolve({ toastType: 'success', message: 'Recarga configurada correctamente.' })
      }, 2000)
    })
  }, [])

  /* ── Reset (first-config flow) ───────────────────────── */
  const reset = useCallback(() => {
    setScreen('home')
    setDirection('forward')
    setPrevScreen(null)
    setSelectedBenefit(null)
    setAmounts(INITIAL_AMOUNTS)
    setIsLoading(false)
    setLoadingType(null)
    setModalOpen(false)
    setModalMonth(null)
    setModalClosing(false)
    setToast(null)
    setToastHiding(false)
  }, [])

  /* ── Reset (prevision flow) ──────────────────────────── */
  const previsionReset = useCallback(() => {
    setScreen('home-activo')
    setDirection('forward')
    setPrevScreen(null)
    setPrevisionAmounts(PREVISION_INITIAL_AMOUNTS)
    setPrevisionTab('proximas')
    setPrevisionModalOpen(false)
    setPrevisionModalMonth(null)
    setPrevisionModalClosing(false)
    setToast(null)
    setToastHiding(false)
  }, [])

  /* ── Reset (pocket flow) ─────────────────────────────── */
  const pocketReset = useCallback(() => {
    setScreen('home-activo-pocket')
    setDirection('forward')
    setPrevScreen(null)
    setPocketToggles({ restaurante: true, transporte: false })
    setToast(null)
    setToastHiding(false)
  }, [])

  const value = {
    // nav
    screen, prevScreen, direction, navigate, goBack,
    // first-config flow
    selectedBenefit, setSelectedBenefit,
    amounts, setAmounts,
    isLoading, setIsLoading,
    loadingType, setLoadingType,
    // first-config modal
    modalOpen, modalMonth, modalClosing, openModal, closeModal,
    // toast
    toast, toastHiding, showToast,
    // first-config actions + data
    saveAmount, reset,
    FISCAL_MONTHS, LIMIT_MONTHLY, LIMIT_ANNUAL,
    // detalle de gasto
    selectedTransactionId, setSelectedTransactionId,
    // prevision flow
    previsionAmounts, setPrevisionAmounts,
    previsionTab, setPrevisionTab,
    previsionModalOpen, previsionModalMonth, previsionModalClosing,
    openPrevisionModal, closePrevisionModal,
    saveAmountActivo, previsionReset,
    PREVISION_PROXIMAS, PREVISION_PASADAS,
    // pocket flow
    pocketToggles, setPocketToggles, pocketReset,
    selectedPocketTx, setSelectedPocketTx,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export const useApp = () => useContext(AppContext)

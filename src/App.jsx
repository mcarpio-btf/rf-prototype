import './App.css'
import { AppProvider, useApp, MOVIMIENTOS, POCKET_MOVIMIENTOS } from './context/AppContext'
import HomeScreen from './screens/HomeScreen'
import WelcomeScreen from './screens/WelcomeScreen'
import BenefitSelectionScreen from './screens/BenefitSelectionScreen'
import RechargeScreen from './screens/RechargeScreen'
import AmountModal from './screens/AmountModal'
import Toast from './components/Toast'
// Prevision flow
import HomeActivoScreen from './screens/HomeActivoScreen'
import RestauranteActivadoScreen from './screens/RestauranteActivadoScreen'
// Pocket flow
import HomeActivoPocket from './screens/HomeActivoPocket'
import RestauranteActivoPocket from './screens/RestauranteActivoPocket'
import ConfiguracionAcumulacion from './screens/ConfiguracionAcumulacion'
import DetalleAcumulacion from './screens/DetalleAcumulacion'
import PocketDetalleGastoScreen from './screens/PocketDetalleGastoScreen'
// Detalle de gasto flow
import DetalleGastoConfirmado from './screens/DetalleGastoConfirmado'
import DetalleGastoRechazado from './screens/DetalleGastoRechazado'
import DetalleGastoPendiente from './screens/DetalleGastoPendiente'
import DetalleGastoRecarga from './screens/DetalleGastoRecarga'

function RechargeActivoScreen() {
  return <RechargeScreen showChips={true} />
}

function DetalleGastoRouter() {
  const { selectedTransactionId } = useApp()
  const tx = [...MOVIMIENTOS, ...POCKET_MOVIMIENTOS].find(m => m.id === selectedTransactionId)
  if (!tx) return null
  if (tx.tipo === 'acumulado')         return <DetalleAcumulacion />
  if (tx.tipo === 'recarga')          return <DetalleGastoRecarga />
  if (tx.estado === 'Confirmado')     return <DetalleGastoConfirmado />
  if (tx.estado === 'Pendiente')      return <DetalleGastoPendiente />
  if (tx.estado === 'Rechazado')      return <DetalleGastoRechazado />
  return null
}

const SCREENS = {
  // First-config flow
  home: HomeScreen,
  welcome: WelcomeScreen,
  'benefit-selection': BenefitSelectionScreen,
  recharge: RechargeScreen,
  // Prevision (activo) flow
  'home-activo': HomeActivoScreen,
  'restaurante-activado': RestauranteActivadoScreen,
  'recharge-activo': RechargeActivoScreen,
  // Pocket flow
  'home-activo-pocket': HomeActivoPocket,
  'restaurante-activo-pocket': RestauranteActivoPocket,
  'configuracion-acumulacion': ConfiguracionAcumulacion,
  'detalle-acumulacion': DetalleAcumulacion,
  'pocket-detalle-gasto': PocketDetalleGastoScreen,
  // Detalle de gasto flow
  'detalle-gasto': DetalleGastoRouter,
}

function MobileApp() {
  const {
    screen, direction, isLoading, loadingType,
    modalOpen, previsionModalOpen,
    reset, previsionReset, pocketReset,
  } = useApp()

  const Screen = SCREENS[screen] ?? HomeScreen
  const transitionClass = direction === 'forward' ? 'screen-enter-forward' : 'screen-enter-back'
  const showGlobalLoader = isLoading && loadingType === 'benefit'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
      {/* Float buttons outside the frame */}
      <div className="float-btns" style={{ position: 'fixed', top: 16, right: 16, zIndex: 9999 }}>
        <button
          className={`float-btn${screen === 'home' || ['welcome','benefit-selection','recharge'].includes(screen) ? ' active' : ''}`}
          onClick={reset}
        >
          Primera configuración
        </button>
        <button
          className={`float-btn${screen === 'home-activo' || ['restaurante-activado','recharge-activo'].includes(screen) ? ' active' : ''}`}
          onClick={previsionReset}
        >
          Previsión
        </button>
        <button
          className={`float-btn${['home-activo-pocket','restaurante-activo-pocket','configuracion-acumulacion','detalle-acumulacion'].includes(screen) ? ' active' : ''}`}
          onClick={pocketReset}
        >
          Pocket
        </button>
      </div>

      <div className="mobile-frame">
        <div className="screen-stack">
          {showGlobalLoader ? (
            <div className="loading-screen">
              <div className="spinner" />
            </div>
          ) : (
            <div key={screen} className={transitionClass} style={{ position: 'absolute', inset: 0 }}>
              <Screen />
            </div>
          )}
        </div>

        {/* Modals inside the frame */}
        {modalOpen && <AmountModal />}
        {previsionModalOpen && <AmountModal previsionMode={true} />}

        {/* Toast — outside scroll container, always visible */}
        <Toast />
      </div>
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <MobileApp />
    </AppProvider>
  )
}

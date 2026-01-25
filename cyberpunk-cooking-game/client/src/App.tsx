import { useState, Suspense, lazy } from 'react'
import { MainMenu } from './pages/main-menu'
import { ThemeProvider } from './app/providers/theme-provider'
import NavigationBar from './widgets/NavigationBar'
import PerformanceMonitor from './widgets/PerformanceMonitor'
import { ScreenType, Recipe } from './types'
import { LogProvider, useLogs } from './contexts/LogContext'
import { PermanentLogPanel } from './widgets/PermanentLogPanel'
import './globals.css'

// 懒加载页面组
const GameScreen = lazy(() => import('./pages/game-screen').then(module => ({ default: module.GameScreen })))
const RecipeSelection = lazy(() => import('./pages/recipe-selection').then(module => ({ default: module.RecipeSelection })))
const EquipmentManager = lazy(() => import('./pages/equipment-manager').then(module => ({ default: module.EquipmentManager })))
const SkillTreePage = lazy(() => import('./pages/skill-tree').then(module => ({ default: module.SkillTreePage })))
const RecipeScreen = lazy(() => import('./pages/recipe-screen').then(module => ({ default: module.RecipeScreen })))
const AdvancedSystems = lazy(() => import('./pages/advanced-systems').then(module => ({ default: module.AdvancedSystems })))
const DeliverySystem = lazy(() => import('./pages/delivery-system').then(module => ({ default: module.DeliverySystem })))
const DeliveryAdventure = lazy(() => import('./pages/delivery-adventure'))
const WorldMap = lazy(() => import('./pages/world-map').then(module => ({ default: module.WorldMap })))
const Leaderboard = lazy(() => import('./pages/enhanced-leaderboard'))
const RecipeBook = lazy(() => import('./pages/recipe-book').then(module => ({ default: module.RecipeBook })))
const FactionSystem = lazy(() => import('./pages/faction-system'))
const EnhancedCookingScreen = lazy(() => import('./pages/enhanced-cooking-screen'))
const AISystem = lazy(() => import('./pages/ai-system'))
const MultiplayerPage = lazy(() => import('./pages/multiplayer'))
const CombatEscortPage = lazy(() => import('./pages/combat-escort-mission').then(module => ({ default: module.CombatEscortPage })))
const ChallengeCenter = lazy(() => import('./pages/challenge-center'))

// 加载状态组
import { GameLoadingScreen } from './shared/ui/GameLoadingScreen';

// 加载状态组
const LoadingSpinner = () => <GameLoadingScreen />;

import { useUser } from './contexts/UserContext'
import { AuthEntry } from './pages/auth/AuthEntry'
import { GMPanel } from './widgets/GMPanel'
import { Toaster } from './shared/ui/toaster'

function AppContent() {
  const { activeUser } = useUser()
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('main-menu')
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null)
  const [selectedMission, setSelectedMission] = useState<any>(null)

  // 如果没有活跃用户，显示登录页
  if (!activeUser) {
    return <AuthEntry />;
  }

  const navigateToScreen = (screen: ScreenType, data?: any) => {
    setCurrentScreen(screen)
    if (data) {
      // Determine data type based on screen or data structure
      if (screen === 'combat-escort' || data.difficulty) {
        setSelectedMission(data)
      } else {
        setSelectedRecipe(data)
      }
    }
  }

  const handleBackToMain = () => {
    setCurrentScreen('main-menu')
    setSelectedRecipe(null)
    setSelectedMission(null)
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case 'main-menu':
        return <MainMenu onNavigate={(screen) => navigateToScreen(screen as any)} />

      case 'game':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <GameScreen onNavigate={setCurrentScreen} />
          </Suspense>
        )

      case 'cooking':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <EnhancedCookingScreen onBack={handleBackToMain} selectedRecipe={selectedRecipe} />
          </Suspense>
        )

      case 'recipe-selection':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <RecipeSelection
              onSelectRecipe={(recipe: Recipe) => navigateToScreen('cooking', recipe)}
              onBack={handleBackToMain}
            />
          </Suspense>
        )

      case 'equipment':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <EquipmentManager onBack={handleBackToMain} />
          </Suspense>
        )

      case 'skills':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <SkillTreePage onBack={handleBackToMain} />
          </Suspense>
        )

      case 'recipe':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <div>
              <RecipeScreen onNavigate={(screen) => navigateToScreen(screen as any)} />
              <NavigationBar onBack={handleBackToMain} />
            </div>
          </Suspense>
        )

      case 'advanced':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <div>
              <AdvancedSystems onNavigate={(screen) => navigateToScreen(screen as any)} />
              <NavigationBar onBack={handleBackToMain} />
            </div>
          </Suspense>
        )

      case 'delivery':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <div>
              <DeliverySystem onNavigate={(screen) => navigateToScreen(screen as any)} />
              <NavigationBar onBack={handleBackToMain} />
            </div>
          </Suspense>
        )

      case 'delivery-adventure':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <DeliveryAdventure
              onNavigate={(screen, data) => navigateToScreen(screen as any, data)}
              onBack={handleBackToMain}
            />
          </Suspense>
        )

      case 'world-map':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <WorldMap
              onNavigate={(screen, data) => navigateToScreen(screen as any, data)}
              onBack={handleBackToMain}
            />
          </Suspense>
        )

      case 'leaderboard':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <Leaderboard
              onNavigate={(screen, data) => navigateToScreen(screen as any, data)}
              onBack={handleBackToMain}
            />
          </Suspense>
        )

      case 'recipe-book':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <RecipeBook onNavigate={(screen, data) => navigateToScreen(screen as any, data)} />
          </Suspense>
        )

      case 'faction-system':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <FactionSystem
              onBack={handleBackToMain}
            />
          </Suspense>
        )

      case 'ai-system':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <div>
              <AISystem />
              <NavigationBar onBack={handleBackToMain} />
            </div>
          </Suspense>
        )

      case 'multiplayer':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <div>
              <MultiplayerPage />
              <NavigationBar onBack={handleBackToMain} />
            </div>
          </Suspense>
        )

      case 'combat-escort':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <CombatEscortPage
              onBack={handleBackToMain}
              initialMission={selectedMission}
            />
          </Suspense>
        )

      case 'challenge-center':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <ChallengeCenter
              onBack={handleBackToMain}
              onNavigate={(screen) => navigateToScreen(screen as any)}
            />
          </Suspense>
        )

      default:
        return <MainMenu onNavigate={(screen) => navigateToScreen(screen as any)} />
    }
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {renderScreen()}

      {/* 全局常驻日志面板 */}
      <AppLogPanel />

      {/* 性能监控组件 - 只在非主菜单时显示 */}
      {currentScreen !== 'main-menu' && (
        <PerformanceMonitor
          screenName={currentScreen}
        />
      )}
    </div>
  )
}

// 辅助组件：从 Context 获取状态并渲染日志面板
const AppLogPanel = () => {
  const { logs, isLogOpen, toggleLog } = useLogs();
  return (
    <PermanentLogPanel
      logs={logs}
      isOpen={isLogOpen}
      onToggle={toggleLog}
    />
  );
}

import { UserProvider } from './contexts/UserContext'

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="cyberpunk-cooking-theme">
      <LogProvider>
        <UserProvider>
          <AppContent />
          <GMPanel />
          <Toaster />
        </UserProvider>
      </LogProvider>
    </ThemeProvider>
  )
}

export default App

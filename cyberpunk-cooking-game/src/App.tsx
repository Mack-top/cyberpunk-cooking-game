import { useState } from 'react'
import { MainMenu } from './pages/main-menu'
import { GameScreen } from './pages/game-screen'
import { CookingScreen } from './pages/cooking-screen'
import { RecipeSelection } from './pages/recipe-selection'
import { EquipmentManager } from './pages/equipment-manager'
import { SkillTreePage } from './pages/skill-tree'
import { RecipeScreen } from './pages/recipe-screen'
import { AdvancedSystems } from './pages/advanced-systems'
import { DeliverySystem } from './pages/delivery-system'
import { DeliveryAdventure } from './pages/delivery-adventure'
import { WorldMap } from './pages/world-map'
import { Leaderboard } from './pages/leaderboard'
import { EnhancedLeaderboard } from './pages/enhanced-leaderboard'
import { RecipeBook } from './pages/recipe-book'
import { FactionSystem } from './pages/faction-system'
import { EnhancedCookingScreen } from './pages/enhanced-cooking-screen'
import { ThemeProvider } from './components/theme-provider'
import './globals.css'

type ScreenType = 'main-menu' | 'game' | 'cooking' | 'enhanced-cooking' | 'recipe-selection' | 'equipment' | 'skills' | 'recipe' | 'advanced' | 'delivery' | 'delivery-adventure' | 'world-map' | 'leaderboard' | 'recipe-book' | 'faction-system'

function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('main-menu')
  const [selectedRecipe, setSelectedRecipe] = useState<any>(null)

  const navigateToScreen = (screen: ScreenType, data?: any) => {
    setCurrentScreen(screen)
    if (data) {
      setSelectedRecipe(data)
    }
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case 'main-menu':
        return <MainMenu onNavigate={navigateToScreen} />
      
      case 'game':
        return (
          <div>
            <GameScreen onNavigate={setCurrentScreen} />
            <div className="fixed top-4 right-4 z-50 flex gap-2">
              <button
                onClick={() => setCurrentScreen('main-menu')}
                className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg font-mono text-sm"
              >
                🏠 主菜单
              </button>
              <button
                onClick={() => setCurrentScreen('cooking')}
                className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-mono text-sm"
              >
                🍳 烹饪演示
              </button>
            </div>
          </div>
        )
      
      case 'cooking':
        return (
          <div>
            <CookingScreen recipe={selectedRecipe} />
            <div className="fixed top-4 left-4 z-50 flex gap-2">
              <button
                onClick={() => setCurrentScreen('main-menu')}
                className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg font-mono text-sm"
              >
                🏠 主菜单
              </button>
              <button
                onClick={() => setCurrentScreen('recipe-selection')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-mono text-sm"
              >
                📖 选择菜谱
              </button>
            </div>
          </div>
        )
      
      case 'recipe-selection':
        return (
          <div>
            <RecipeSelection 
              onSelectRecipe={(recipe) => navigateToScreen('cooking', recipe)}
              onBack={() => setCurrentScreen('main-menu')}
            />
            <div className="fixed top-4 left-4 z-50">
              <button
                onClick={() => setCurrentScreen('main-menu')}
                className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg font-mono text-sm"
              >
                🏠 主菜单
              </button>
            </div>
          </div>
        )
      
      case 'equipment':
        return (
          <div>
            <EquipmentManager onBack={() => setCurrentScreen('main-menu')} />
            <div className="fixed top-4 left-4 z-50">
              <button
                onClick={() => setCurrentScreen('main-menu')}
                className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg font-mono text-sm"
              >
                🏠 主菜单
              </button>
            </div>
          </div>
        )
      
      case 'skills':
        return (
          <div>
            <SkillTreePage onBack={() => setCurrentScreen('main-menu')} />
            <div className="fixed top-4 left-4 z-50">
              <button
                onClick={() => setCurrentScreen('main-menu')}
                className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg font-mono text-sm"
              >
                🏠 主菜单
              </button>
            </div>
          </div>
        )
      
      case 'recipe':
        return (
          <div>
            <RecipeScreen onNavigate={setCurrentScreen} />
            <div className="fixed top-4 left-4 z-50">
              <button
                onClick={() => setCurrentScreen('main-menu')}
                className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg font-mono text-sm"
              >
                🏠 主菜单
              </button>
            </div>
          </div>
        )
      
      case 'advanced':
        return (
          <div>
            <AdvancedSystems onNavigate={setCurrentScreen} />
            <div className="fixed top-4 left-4 z-50">
              <button
                onClick={() => setCurrentScreen('main-menu')}
                className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg font-mono text-sm"
              >
                🏠 主菜单
              </button>
            </div>
          </div>
        )
      
      case 'delivery':
        return (
          <div>
            <DeliverySystem onNavigate={setCurrentScreen} />
            <div className="fixed top-4 left-4 z-50">
              <button
                onClick={() => setCurrentScreen('main-menu')}
                className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg font-mono text-sm"
              >
                🏠 主菜单
              </button>
            </div>
          </div>
        )
      
      case 'delivery-adventure':
        return (
          <div>
            <DeliveryAdventure />
            <div className="fixed top-4 left-4 z-50">
              <button
                onClick={() => setCurrentScreen('main-menu')}
                className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg font-mono text-sm"
              >
                🏠 主菜单
              </button>
            </div>
          </div>
        )
      
      case 'world-map':
        return (
          <div>
            <WorldMap onNavigate={navigateToScreen} />
            <div className="fixed top-4 left-4 z-50">
              <button
                onClick={() => setCurrentScreen('main-menu')}
                className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg font-mono text-sm"
              >
                🏠 主菜单
              </button>
            </div>
          </div>
        )
      
      case 'leaderboard':
        return (
          <div>
            <Leaderboard onNavigate={navigateToScreen} />
            <div className="fixed top-4 left-4 z-50">
              <button
                onClick={() => setCurrentScreen('main-menu')}
                className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg font-mono text-sm"
              >
                🏠 主菜单
              </button>
            </div>
          </div>
        )
      
      case 'recipe-book':
        return (
          <div>
            <RecipeBook onNavigate={navigateToScreen} playerLevel={5} playerReputation={1000} />
            <div className="fixed top-4 left-4 z-50">
              <button
                onClick={() => setCurrentScreen('main-menu')}
                className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg font-mono text-sm"
              >
                🏠 主菜单
              </button>
            </div>
          </div>
        )
      
      case 'enhanced-cooking':
        return (
          <div>
            <EnhancedCookingScreen />
            <div className="fixed top-4 left-4 z-50">
              <button
                onClick={() => setCurrentScreen('main-menu')}
                className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg font-mono text-sm"
              >
                🏠 主菜单
              </button>
            </div>
          </div>
        )
      
      case 'faction-system':
        return (
          <div>
            <FactionSystem onNavigate={navigateToScreen} playerLevel={5} />
            <div className="fixed top-4 left-4 z-50">
              <button
                onClick={() => setCurrentScreen('main-menu')}
                className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg font-mono text-sm"
              >
                🏠 主菜单
              </button>
            </div>
          </div>
        )
      
      default:
        return <MainMenu onNavigate={navigateToScreen} />
    }
  }

  return (
    <ThemeProvider defaultTheme="dark" storageKey="cyberpunk-cooking-theme">
      <div className="min-h-screen bg-gray-900">
        {renderScreen()}
      </div>
    </ThemeProvider>
  )
}

export default App
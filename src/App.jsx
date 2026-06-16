import { useState } from 'react'
import HomeScreen from './screens/HomeScreen'
import GameSelectScreen from './screens/GameSelectScreen'
import ProfileScreen from './screens/ProfileScreen'
import CaregiverScreen from './screens/CaregiverScreen'
import MMSEScreen from './screens/MMSEScreen'
import ResultScreen from './screens/ResultScreen'
import MemoryCardGame from './games/MemoryCardGame'
import NumberMemoryGame from './games/NumberMemoryGame'
import ColorShapeGame from './games/ColorShapeGame'
import WordAssocGame from './games/WordAssocGame'
import MathGame from './games/MathGame'
import PictureMatchGame from './games/PictureMatchGame'

export const SCREENS = {
  HOME: 'home',
  GAMES: 'games',
  PROFILE: 'profile',
  CAREGIVER: 'caregiver',
  MMSE: 'mmse',
  RESULT: 'result',
  GAME_MEMORY: 'game_memory',
  GAME_NUMBER: 'game_number',
  GAME_COLOR: 'game_color',
  GAME_WORD: 'game_word',
  GAME_MATH: 'game_math',
  GAME_PICTURE: 'game_picture',
}

export default function App() {
  const [screen, setScreen] = useState(SCREENS.HOME)
  const [lastResult, setLastResult] = useState(null)

  const navigate = (s, result = null) => {
    if (result) setLastResult(result)
    setScreen(s)
    window.scrollTo(0, 0)
  }

  const props = { navigate, SCREENS }

  switch (screen) {
    case SCREENS.HOME: return <HomeScreen {...props} />
    case SCREENS.GAMES: return <GameSelectScreen {...props} />
    case SCREENS.PROFILE: return <ProfileScreen {...props} />
    case SCREENS.CAREGIVER: return <CaregiverScreen {...props} />
    case SCREENS.MMSE: return <MMSEScreen {...props} />
    case SCREENS.RESULT: return <ResultScreen {...props} result={lastResult} />
    case SCREENS.GAME_MEMORY: return <MemoryCardGame {...props} />
    case SCREENS.GAME_NUMBER: return <NumberMemoryGame {...props} />
    case SCREENS.GAME_COLOR: return <ColorShapeGame {...props} />
    case SCREENS.GAME_WORD: return <WordAssocGame {...props} />
    case SCREENS.GAME_MATH: return <MathGame {...props} />
    case SCREENS.GAME_PICTURE: return <PictureMatchGame {...props} />
    default: return <HomeScreen {...props} />
  }
}

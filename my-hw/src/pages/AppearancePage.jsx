import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'

function AppearancePage() {
  const { theme, toggleTheme } = useContext(ThemeContext)

  return (
    <div>
      <h2>Настройки внешнего вида</h2>
      <p>Текущая тема: {theme === 'light' ? 'Светлая' : 'Тёмная'}</p>
      <button onClick={toggleTheme}>Переключить тему</button>
    </div>
  )
}

export default AppearancePage
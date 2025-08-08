import { useGlobals } from '@/context/GlobalContext'
import { MoonIcon, SunIcon } from '@radix-ui/react-icons'

export function ThemeToggle() {
  const { theme, toggleTheme } = useGlobals()

  return (
    <button
      onClick={toggleTheme}
      aria-label={`Toggle ${theme === 'light' ? 'dark' : 'light'} mode`}
      className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors cursor-pointer"
    >
      {theme === 'light' ? <MoonIcon /> : <SunIcon />}
    </button>
  )
}
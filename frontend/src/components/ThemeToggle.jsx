import { useApp } from '../context/AppContext'

const ThemeToggle = () => {
  const { theme, setTheme } = useApp()

  return (
    <button
      type="button"
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="surface-soft group relative inline-flex h-10 w-20 items-center rounded-full border border-[color:color-mix(in_oklab,var(--brand)_30%,white_70%)] p-1 backdrop-blur-md transition duration-300 hover:shadow-[0_0_0_6px_rgba(0,0,0,0.06)]"
      aria-label="Toggle dark mode"
    >
      <span className="absolute left-3 text-xs font-semibold tracking-wide text-[var(--text-secondary)]">
        {theme === 'dark' ? 'ON' : 'OFF'}
      </span>
      <span
        className={`grid h-8 w-8 place-items-center rounded-full bg-[var(--brand)] text-white transition duration-300 ${
          theme === 'dark' ? 'translate-x-10' : 'translate-x-0'
        }`}
      >
        {theme === 'dark' ? 'D' : 'L'}
      </span>
    </button>
  )
}

export default ThemeToggle

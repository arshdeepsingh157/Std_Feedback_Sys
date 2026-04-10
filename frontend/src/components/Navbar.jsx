import { useState } from 'react'
import { GraduationCap, Menu } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

const Navbar = ({ user, onAuthToggle, onSwitchRole, onMenuToggle }) => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-[color:color-mix(in_oklab,var(--brand)_26%,white_74%)] bg-[var(--surface)/0.82] backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-[1300px] items-center justify-between px-4 sm:px-6 lg:px-10">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onMenuToggle}
            className="surface-soft grid h-10 w-10 place-items-center rounded-xl border border-[color:color-mix(in_oklab,var(--brand)_30%,white_70%)] text-[var(--text-primary)] shadow-sm transition hover:-translate-y-0.5 md:hidden"
            aria-label="Toggle sidebar"
          >
            <Menu size={20} />
          </button>
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[var(--brand)] to-[var(--brand-2)] text-white shadow-md">
              <GraduationCap size={24} strokeWidth={2.5} />
            </div>
            <div>
              <p className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">EduFeedback</p>
              <p className="text-xs font-semibold tracking-[0.18em] text-[var(--brand)]">STUDENT HUB</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />

          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="surface-soft inline-flex items-center gap-2 rounded-2xl border border-[color:color-mix(in_oklab,var(--brand)_30%,white_70%)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] shadow-[var(--soft-shadow)] transition hover:-translate-y-0.5"
            >
              {user ? (
                <>
                  <span>{`${user.name} (${user.role})`}</span>
                  {user.role === 'student' && user.profilePic ? (
                    <img
                      src={user.profilePic}
                      alt={`${user.name} profile`}
                      className="h-8 w-8 rounded-full border border-[color:color-mix(in_oklab,var(--brand)_36%,white_64%)] object-cover"
                    />
                  ) : (
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[color:color-mix(in_oklab,var(--brand)_36%,white_64%)] bg-[var(--surface-2)] text-xs font-semibold text-[var(--text-primary)]">
                      {user.role === 'admin' ? 'AD' : user.name?.charAt(0)?.toUpperCase() ?? 'U'}
                    </span>
                  )}
                </>
              ) : (
                'Login'
              )}
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-3 min-w-56 rounded-2xl border border-white/20 bg-[var(--surface)] p-2 shadow-[var(--soft-shadow)]">
                <button
                  type="button"
                  onClick={() => {
                    onAuthToggle()
                    setMenuOpen(false)
                  }}
                  className="w-full rounded-xl px-3 py-2 text-left text-sm text-[var(--text-primary)] transition hover:bg-[var(--surface-2)]"
                >
                  {user ? 'Logout' : 'Login'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar

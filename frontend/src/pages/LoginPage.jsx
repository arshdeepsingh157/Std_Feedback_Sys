import { GraduationCap, ShieldCheck } from 'lucide-react'

const LoginPage = ({ onLogin }) => {
  return (
    <main className="min-h-svh flex items-center justify-center bg-[var(--background)] p-4 relative">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>
      
      <div className="glass-panel w-full max-w-md p-8 sm:p-10 animate-rise text-center">
        <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-2">Welcome Back</h1>
        <p className="text-sm text-[var(--text-secondary)] mb-8">
          Please select your role to continue to the feedback portal.
        </p>

        <div className="flex flex-col gap-4">
          <button
            type="button"
            onClick={() => onLogin('student')}
            className="group relative flex w-full items-center justify-between overflow-hidden rounded-2xl border border-[color:color-mix(in_oklab,var(--brand)_34%,transparent_66%)] bg-[color:color-mix(in_oklab,var(--surface)_88%,white_12%)] p-6 text-left transition hover:border-[var(--brand)] hover:shadow-[var(--soft-shadow)] hover:scale-[1.02]"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                <GraduationCap size={24} />
              </div>
              <div>
                <span className="block text-lg font-semibold text-[var(--text-primary)]">Login as Student</span>
                <span className="block text-sm text-[var(--text-secondary)]">Submit feedback & view dashboard</span>
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onLogin('admin')}
            className="group relative flex w-full items-center justify-between overflow-hidden rounded-2xl border border-[color:color-mix(in_oklab,var(--brand)_34%,transparent_66%)] bg-[color:color-mix(in_oklab,var(--surface)_88%,white_12%)] p-6 text-left transition hover:border-[var(--brand)] hover:shadow-[var(--soft-shadow)] hover:scale-[1.02]"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 transition group-hover:bg-emerald-600 group-hover:text-white">
                <ShieldCheck size={24} />
              </div>
              <div>
                <span className="block text-lg font-semibold text-[var(--text-primary)]">Login as Admin</span>
                <span className="block text-sm text-[var(--text-secondary)]">Manage forms & analyze reports</span>
              </div>
            </div>
          </button>
        </div>
      </div>
    </main>
  )
}

export default LoginPage
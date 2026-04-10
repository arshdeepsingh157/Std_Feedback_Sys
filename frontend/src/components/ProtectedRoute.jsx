const ProtectedRoute = ({ user, allow, fallback, children }) => {
  if (!user || !allow) {
    return (
      fallback || (
        <section className="glass-panel p-6 text-center sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">Restricted</p>
          <h2 className="mt-2 text-2xl font-semibold text-[var(--text-primary)]">Admin Access Required</h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            This section is available only for administrators.
          </p>
        </section>
      )
    )
  }

  return children
}

export default ProtectedRoute

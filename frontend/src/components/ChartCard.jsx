const ChartCard = ({ title, subtitle, children }) => {
  return (
    <article className="glass-panel space-y-4 p-5 sm:p-6">
      <header>
        <h3 className="text-lg font-semibold text-[var(--text-primary)]">{title}</h3>
        {subtitle ? <p className="text-sm text-[var(--text-secondary)]">{subtitle}</p> : null}
      </header>
      <div className="h-72 w-full">{children}</div>
    </article>
  )
}

export default ChartCard

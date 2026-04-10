const RankingBlock = ({ title, entries }) => {
  const top = entries.slice(0, 3)
  const low = entries.slice(-2).reverse()

  return (
    <article className="glass-panel space-y-4 p-5">
      <h3 className="text-lg font-semibold text-[var(--text-primary)]">{title}</h3>

      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-emerald-600 dark:text-emerald-400">Top Performers</p>
        {top.map((entry, index) => (
          <div
            key={entry.name}
            className="flex items-center justify-between rounded-xl bg-emerald-100/65 dark:bg-emerald-900/30 px-3 py-2 text-sm"
          >
            <span className="font-medium text-[var(--text-primary)]">
              #{index + 1} {entry.name}
            </span>
            <span className="font-semibold text-emerald-700 dark:text-emerald-400">{entry.score}/5</span>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-blue-600 dark:text-blue-400">Lowest Rated Areas</p>
        {low.map((entry) => (
          <div
            key={entry.name}
            className="flex items-center justify-between rounded-xl bg-blue-100/70 dark:bg-blue-900/30 px-3 py-2 text-sm"
          >
            <span className="font-medium text-[var(--text-primary)]">{entry.name}</span>
            <span className="font-semibold text-blue-700 dark:text-blue-400">{entry.score}/5</span>
          </div>
        ))}
      </div>
    </article>
  )
}

const RankingPage = ({ ranking }) => {
  return (
    <section className="space-y-5">
      <div className="glass-panel p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">Ranking Intelligence</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--text-primary)]">Performance Ranking</h2>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Highlights strong performers and areas needing strategic improvement.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <RankingBlock title="Teacher Ranking" entries={ranking.teacherRank} />
        <RankingBlock title="Course Ranking" entries={ranking.courseRank} />
        <RankingBlock title="Infrastructure Ranking" entries={ranking.infraRank} />
      </div>
    </section>
  )
}

export default RankingPage

import { getEntryAverage } from '../utils/analytics'

const MySubmissionsPage = ({ user, feedbackEntries, alumniEntries }) => {
  const ownFeedback = (Array.isArray(feedbackEntries) ? feedbackEntries : [])
    .filter((entry) => entry?.userId === user?.id)
    .sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt))

  const ownAlumni = (Array.isArray(alumniEntries) ? alumniEntries : [])
    .filter((entry) => entry?.userId === user?.id)
    .sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt))

  if (!user) {
    return (
      <section className="glass-panel p-8 text-center">
        <h2 className="text-2xl font-semibold text-[var(--text-primary)]">Login required</h2>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">Please login to view your submissions.</p>
      </section>
    )
  }

  return (
    <section className="space-y-6">
      <div className="glass-panel p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">Student Records</p>
        <h1 className="mt-2 text-3xl font-semibold text-[var(--text-primary)]">My Submissions</h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          View only your own submitted feedback history and scores.
        </p>
      </div>

      <article className="glass-panel p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-[var(--text-primary)]">Category Submissions</h2>
          <p className="text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)]">{ownFeedback.length} entries</p>
        </div>

        <ul className="space-y-3">
          {ownFeedback.length ? (
            ownFeedback.map((entry, index) => (
              <li key={`${entry.categoryId}-${index}`} className="rounded-2xl bg-white/60 px-4 py-3">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">{entry.categoryTitle}</p>
                    <p className="text-xs text-[var(--text-secondary)]">{new Date(entry.submittedAt).toLocaleString()}</p>
                  </div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">Avg: {getEntryAverage(entry)}/5</p>
                </div>
              </li>
            ))
          ) : (
            <li className="rounded-2xl bg-white/60 px-4 py-3 text-sm text-[var(--text-secondary)]">
              You have not submitted category feedback yet.
            </li>
          )}
        </ul>
      </article>

      <article className="glass-panel p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-[var(--text-primary)]">Alumni Submission</h2>
          <p className="text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)]">{ownAlumni.length} entries</p>
        </div>

        <ul className="space-y-3">
          {ownAlumni.length ? (
            ownAlumni.map((entry, index) => (
              <li key={`alumni-${index}`} className="rounded-2xl bg-white/60 px-4 py-3">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm font-semibold text-[var(--text-primary)]">Alumni Feedback</p>
                  <p className="text-xs text-[var(--text-secondary)]">{new Date(entry.submittedAt).toLocaleString()}</p>
                </div>
              </li>
            ))
          ) : (
            <li className="rounded-2xl bg-white/60 px-4 py-3 text-sm text-[var(--text-secondary)]">
              No alumni feedback submitted by your account.
            </li>
          )}
        </ul>
      </article>
    </section>
  )
}

export default MySubmissionsPage

import RatingInput from './RatingInput'

const FeedbackCard = ({
  category,
  question,
  questionIndex,
  totalQuestions,
  rating,
  onRate,
  onPrevious,
  onNext,
  onSubmit,
  comment,
  onCommentChange,
  submitting,
  isAnonymous,
  setIsAnonymous,
}) => {
  const isLastQuestion = questionIndex + 1 === totalQuestions

  return (
    <section className="glass-panel animate-rise space-y-6 p-6 sm:p-8">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">{category.title}</p>
        <h2 className="mt-2 text-2xl font-semibold text-[var(--text-primary)]">{category.description}</h2>
      </header>

      <article key={question.id} className="surface-soft space-y-4 rounded-2xl p-5 transition duration-300">
        <div className="flex items-center justify-between text-sm text-[var(--text-secondary)]">
          <span>
            Question {questionIndex + 1}/{totalQuestions}
          </span>
          <span>{Math.round(((questionIndex + 1) / totalQuestions) * 100)}% viewed</span>
        </div>
        <h3 className="text-lg font-medium leading-relaxed text-[var(--text-primary)]">{question.text}</h3>
        <RatingInput value={rating} onChange={onRate} />
      </article>

      {isLastQuestion && (
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-[var(--text-primary)]" htmlFor="feedback-comment">
              Additional comment (optional)
            </label>
            <textarea
              id="feedback-comment"
              rows={4}
              value={comment}
              onChange={(event) => onCommentChange(event.target.value)}
              className="surface-soft w-full rounded-2xl border border-[color:color-mix(in_oklab,var(--brand)_34%,white_66%)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--brand)]"
              placeholder="Share anything that can help us improve your learning experience..."
            />
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="anonymous-student-card"
              checked={isAnonymous}
              onChange={(e) => setIsAnonymous(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 text-[var(--brand)] focus:ring-[var(--brand)]"
            />
            <label htmlFor="anonymous-student-card" className="text-sm font-semibold text-[color:color-mix(in_oklab,var(--text-primary)_80%,transparent)]">
              Submit Anonymously (Hide my name and roll number)
            </label>
          </div>
        </div>
      )}

      <footer className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onPrevious}
          disabled={questionIndex === 0}
          className="surface-soft rounded-xl border border-[color:color-mix(in_oklab,var(--brand)_34%,white_66%)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>

        {!isLastQuestion ? (
          <button
            type="button"
            onClick={onNext}
            className="rounded-xl bg-gradient-to-r from-[var(--brand)] to-[var(--brand-2)] px-5 py-2 text-sm font-semibold text-white shadow-[var(--soft-shadow)] transition hover:opacity-90"
          >
            Next Question
          </button>
        ) : (
          <button
            type="button"
            onClick={onSubmit}
            disabled={submitting}
            className="rounded-xl bg-gradient-to-r from-[var(--brand)] to-[var(--brand-2)] px-5 py-2 text-sm font-semibold text-white shadow-[var(--soft-shadow)] transition hover:opacity-90 disabled:cursor-wait disabled:opacity-70"
          >
            {submitting ? 'Submitting...' : 'Submit Category Feedback'}
          </button>
        )}
      </footer>
    </section>
  )
}

export default FeedbackCard

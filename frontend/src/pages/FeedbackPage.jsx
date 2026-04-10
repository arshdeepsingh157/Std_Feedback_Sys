import { useMemo, useState } from 'react'
import FeedbackCard from '../components/FeedbackCard'
import ProgressBar from '../components/ProgressBar'
import RatingInput from '../components/RatingInput'

const FeedbackPage = ({
  categories,
  setCategories,
  alumniQuestions,
  setAlumniQuestions,
  submitFeedback,
  submitAlumniFeedback,
  user,
  onGoDashboard,
  isFeedbackOpen,
  setIsFeedbackOpen,
}) => {
  const [feedbackType, setFeedbackType] = useState(null)
  const [categoryIndex, setCategoryIndex] = useState(0)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [ratings, setRatings] = useState({})
  const [comment, setComment] = useState('')
  const [isAnonymous, setIsAnonymous] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [alumniResponses, setAlumniResponses] = useState({})
  const [alumniComment, setAlumniComment] = useState('')
  const [alumniMessage, setAlumniMessage] = useState('')

  const normalizedCategories = Array.isArray(categories)
    ? categories.map((item) => ({
        ...item,
        questions: Array.isArray(item?.questions) ? item.questions : [],
      }))
    : []
  const safeCategories = normalizedCategories.filter((item) => item && typeof item.id === 'string')
  const safeAlumniQuestions = Array.isArray(alumniQuestions) ? alumniQuestions : []
  const isAdmin = user?.role === 'admin'
  const canEditCategories = typeof setCategories === 'function'
  const canEditAlumniQuestions = typeof setAlumniQuestions === 'function'

  const category = categoryIndex < safeCategories.length ? safeCategories[categoryIndex] : null
  const categoryQuestions = category?.questions ?? []
  const question = category ? category.questions[questionIndex] : null

  const answeredCount = useMemo(() => {
    if (!category) return 0
    return categoryQuestions.filter((item) => Number.isInteger(ratings[item.id])).length
  }, [category, categoryQuestions, ratings])

  const categoryProgress =
    category && categoryQuestions.length
      ? Math.round((answeredCount / categoryQuestions.length) * 100)
      : 100
  const totalProgress = safeCategories.length
    ? Math.round(((categoryIndex + categoryProgress / 100) / safeCategories.length) * 100)
    : 100

  const setRating = (value) => {
    if (!question) return
    setRatings((prev) => ({ ...prev, [question.id]: value }))
    setError('')
  }

  const goNextQuestion = () => {
    if (!question) return
    if (!ratings[question.id]) {
      setError('Please rate this question before moving ahead.')
      return
    }

    setQuestionIndex((prev) => prev + 1)
  }

  const goPreviousQuestion = () => {
    setQuestionIndex((prev) => Math.max(0, prev - 1))
    setError('')
  }

  const selectFeedbackType = (nextType) => {
    setFeedbackType(nextType)
    setError('')
    setAlumniMessage('')
  }

  const submitCategory = () => {
    if (!category) return
    const missing = categoryQuestions.some((item) => !ratings[item.id])
    if (missing) {
      setError('Every question requires a rating. Comment is optional.')
      return
    }

    setSubmitting(true)
    submitFeedback({ category, responses: ratings, comment, isAnonymous })

    setTimeout(() => {
      setSubmitting(false)
      setError('')
      if (categoryIndex + 1 < safeCategories.length) {
        setCategoryIndex((prev) => prev + 1)
        setQuestionIndex(0)
        setRatings({})
        setComment('')
        setIsAnonymous(false)
      } else {
        setCategoryIndex(safeCategories.length)
      }
    }, 450)
  }

  const submitAlumniForm = () => {
    const hasMissing = safeAlumniQuestions.some((item) => !alumniResponses[item.id])
    if (hasMissing) {
      setAlumniMessage('Please provide ratings for all alumni questions.')
      return
    }

    submitAlumniFeedback({ responses: alumniResponses, comment: alumniComment, isAnonymous })
    setAlumniMessage('Alumni feedback submitted successfully.')
  }

  const updateCategoryField = (categoryId, field, value) => {
    if (!canEditCategories) return
    setCategories((prev) => {
      const safePrev = Array.isArray(prev) ? prev : []
      return safePrev.map((categoryItem) =>
        categoryItem.id === categoryId ? { ...categoryItem, [field]: value } : categoryItem,
      )
    })
  }

  const updateQuestionText = (categoryId, questionIndexToUpdate, value) => {
    if (!canEditCategories) return
    setCategories((prev) => {
      const safePrev = Array.isArray(prev) ? prev : []
      return safePrev.map((categoryItem) => {
        if (categoryItem.id !== categoryId) return categoryItem
        const nextQuestions = (Array.isArray(categoryItem.questions) ? categoryItem.questions : []).map(
          (questionItem, questionIndexCurrent) =>
            questionIndexCurrent === questionIndexToUpdate ? { ...questionItem, text: value } : questionItem,
        )
        return { ...categoryItem, questions: nextQuestions }
      })
    })
  }

  const removeQuestion = (categoryId, questionIndexToRemove) => {
    if (!canEditCategories) return
    setCategories((prev) => {
      const safePrev = Array.isArray(prev) ? prev : []
      return safePrev.map((categoryItem) => {
        if (categoryItem.id !== categoryId) return categoryItem
        const nextQuestions = (Array.isArray(categoryItem.questions) ? categoryItem.questions : []).filter(
          (_, index) => index !== questionIndexToRemove
        )
        return { ...categoryItem, questions: nextQuestions }
      })
    })
  }

  const addNewQuestion = (categoryId) => {
    if (!canEditCategories) return
    setCategories((prev) => {
      const safePrev = Array.isArray(prev) ? prev : []
      return safePrev.map((categoryItem) => {
        if (categoryItem.id !== categoryId) return categoryItem
        const existingQuestions = Array.isArray(categoryItem.questions) ? categoryItem.questions : []
        return {
          ...categoryItem,
          questions: [
            ...existingQuestions,
            {
              id: `${categoryId}-q-${Date.now()}`,
              text: '',
            },
          ],
        }
      })
    })
  }

  const updateAlumniQuestionField = (questionIndexToUpdate, field, value) => {
    if (!canEditAlumniQuestions) return
    setAlumniQuestions((prev) => {
      const safePrev = Array.isArray(prev) ? prev : []
      return safePrev.map((questionItem, index) =>
        index === questionIndexToUpdate ? { ...questionItem, [field]: value } : questionItem
      )
    })
  }

  const removeAlumniQuestion = (questionIndexToRemove) => {
    if (!canEditAlumniQuestions) return
    setAlumniQuestions((prev) => {
      const safePrev = Array.isArray(prev) ? prev : []
      return safePrev.filter((_, index) => index !== questionIndexToRemove)
    })
  }

  const addNewAlumniQuestion = () => {
    if (!canEditAlumniQuestions) return
    setAlumniQuestions((prev) => {
      const safePrev = Array.isArray(prev) ? prev : []
      return [
        ...safePrev,
        {
          id: `alumni-q-${Date.now()}`,
          label: 'New Topic',
          text: '',
        },
      ]
    })
  }

  const handleAdminSubmit = () => {
    // Categories and alumni questions are already updating context on change. 
    // Just show a success message to satisfy "submit button" workflow if wanted, 
    // or trigger an alert
    setError('')
    alert('Feedback form configurations have been saved successfully.')
  }

  if (!user) {
    return (
      <section className="glass-panel p-8 text-center">
        <h2 className="text-2xl font-semibold text-[var(--text-primary)]">Login required</h2>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">Please login to submit feedback.</p>
      </section>
    )
  }

  if (isAdmin) {
    return (
      <section className="space-y-5">
        <div className="glass-panel p-6 sm:p-8">
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">Admin Feedback Form Editor</p>
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-[var(--text-secondary)]">Feedback Portal:</span>
              <button
                type="button"
                onClick={() => setIsFeedbackOpen(!isFeedbackOpen)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  isFeedbackOpen ? 'bg-emerald-500' : 'bg-red-500'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    isFeedbackOpen ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
              <span className={`text-sm font-bold ${isFeedbackOpen ? 'text-emerald-500' : 'text-red-500'}`}>
                {isFeedbackOpen ? 'OPEN' : 'CLOSED'}
              </span>
            </div>
          </div>
          <h2 className="text-3xl font-semibold text-[var(--text-primary)]">Manage Feedback Questions</h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Admin can edit the feedback form and add new questions. Toggle the switch above to open or close the portal.
          </p>
        </div>

        {!safeCategories.length ? (
          <div className="glass-panel p-6 text-sm text-[var(--text-secondary)]">
            No categories configured yet.
          </div>
        ) : null}

        {safeCategories.map((categoryItem) => (
          <article key={categoryItem.id} className="glass-panel space-y-4 p-5 sm:p-6">
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="space-y-1 text-sm text-[var(--text-secondary)]">
                <span className="font-semibold text-[var(--text-primary)]">Category Title</span>
                <input
                  type="text"
                  value={categoryItem.title || ''}
                  onChange={(event) => updateCategoryField(categoryItem.id, 'title', event.target.value)}
                  className="w-full rounded-xl border border-[color:color-mix(in_oklab,var(--brand)_34%,transparent_66%)] bg-[color:color-mix(in_oklab,var(--surface)_88%,white_12%)] px-3 py-2 text-sm text-[var(--text-primary)] transition focus:border-[var(--brand)] outline-none"
                />
              </label>
              <label className="space-y-1 text-sm text-[var(--text-secondary)]">
                <span className="font-semibold text-[var(--text-primary)]">Category Description</span>
                <input
                  type="text"
                  value={categoryItem.description || ''}
                  onChange={(event) => updateCategoryField(categoryItem.id, 'description', event.target.value)}
                  className="w-full rounded-xl border border-[color:color-mix(in_oklab,var(--brand)_34%,transparent_66%)] bg-[color:color-mix(in_oklab,var(--surface)_88%,white_12%)] px-3 py-2 text-sm text-[var(--text-primary)] transition focus:border-[var(--brand)] outline-none"
                />
              </label>
            </div>

            <div className="space-y-3">
              {(categoryItem.questions || []).map((questionItem, questionIndexCurrent) => (
                <div key={questionItem.id || `${categoryItem.id}-${questionIndexCurrent}`} className="flex gap-2 items-end">
                  <label className="flex-1 space-y-1 text-sm text-[var(--text-secondary)]">
                    <span className="font-semibold text-[var(--text-primary)]">Question {questionIndexCurrent + 1}</span>
                    <input
                      type="text"
                      value={questionItem.text || ''}
                      onChange={(event) =>
                        updateQuestionText(categoryItem.id, questionIndexCurrent, event.target.value)
                      }
                      className="w-full rounded-xl border border-[color:color-mix(in_oklab,var(--brand)_34%,transparent_66%)] bg-[color:color-mix(in_oklab,var(--surface)_88%,white_12%)] px-3 py-2 text-sm text-[var(--text-primary)] transition focus:border-[var(--brand)] outline-none"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => removeQuestion(categoryItem.id, questionIndexCurrent)}
                    className="mb-[1px] rounded-xl bg-red-500/10 px-3 py-2 text-sm font-semibold text-red-600 dark:text-red-400 hover:bg-red-500/20 transition"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => addNewQuestion(categoryItem.id)}
              className="rounded-xl bg-gradient-to-r from-[var(--brand)] to-[var(--brand-2)] px-5 py-2 text-sm font-semibold text-white shadow-[var(--soft-shadow)] transition hover:opacity-90"
            >
              Add New Question
            </button>
          </article>
        ))}

        <article className="glass-panel space-y-4 p-5 sm:p-6">
          <p className="text-xl font-semibold text-[var(--text-primary)]">Manage Alumni Questions</p>
          <div className="space-y-3">
            {safeAlumniQuestions.map((questionItem, questionIndex) => (
              <div key={questionItem.id || `alumni-${questionIndex}`} className="flex flex-col gap-2 rounded-xl border border-white/20 bg-white/40 p-4 sm:flex-row sm:items-end">
                <label className="flex-1 space-y-1 text-sm text-[var(--text-secondary)]">
                  <span className="font-semibold text-[var(--text-primary)]">Label (Topic)</span>
                  <input
                    type="text"
                    value={questionItem.label || ''}
                    onChange={(event) => updateAlumniQuestionField(questionIndex, 'label', event.target.value)}
                    className="w-full rounded-xl border border-[color:color-mix(in_oklab,var(--brand)_34%,transparent_66%)] bg-[color:color-mix(in_oklab,var(--surface)_88%,white_12%)] px-3 py-2 text-sm text-[var(--text-primary)] transition focus:border-[var(--brand)] outline-none"
                  />
                </label>
                <label className="flex-1 space-y-1 text-sm text-[var(--text-secondary)]">
                  <span className="font-semibold text-[var(--text-primary)]">Question Text</span>
                  <input
                    type="text"
                    value={questionItem.text || ''}
                    onChange={(event) => updateAlumniQuestionField(questionIndex, 'text', event.target.value)}
                    className="w-full rounded-xl border border-[color:color-mix(in_oklab,var(--brand)_34%,transparent_66%)] bg-[color:color-mix(in_oklab,var(--surface)_88%,white_12%)] px-3 py-2 text-sm text-[var(--text-primary)] transition focus:border-[var(--brand)] outline-none"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => removeAlumniQuestion(questionIndex)}
                  className="mt-2 w-full rounded-xl bg-red-500/10 px-3 py-2 text-sm font-semibold text-red-600 dark:text-red-400 hover:bg-red-500/20 transition sm:mt-0 sm:w-auto"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={addNewAlumniQuestion}
            className="rounded-xl bg-gradient-to-r from-[var(--brand)] to-[var(--brand-2)] px-5 py-2 text-sm font-semibold text-white shadow-[var(--soft-shadow)] transition hover:opacity-90"
          >
            Add New Alumni Question
          </button>
        </article>

        <div className="flex justify-end pt-4">
          <button
            type="button"
            onClick={handleAdminSubmit}
            className="rounded-xl bg-[var(--text-primary)] px-8 py-3 text-sm font-semibold text-white shadow-xl transition hover:opacity-90"
          >
            Save Changes
          </button>
        </div>
      </section>
    )
  }

  if (!isFeedbackOpen && !isAdmin) {
    return (
      <section className="glass-panel p-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">Feedback Unavailable</p>
        <h2 className="mt-2 text-2xl font-semibold text-[var(--text-primary)]">The Portal is Currently Closed</h2>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          The administration has temporarily disabled the feedback submission portal. Please check back later.
        </p>
      </section>
    )
  }

  if (!safeCategories.length) {
    return (
      <section className="glass-panel p-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">Feedback Unavailable</p>
        <h2 className="mt-2 text-2xl font-semibold text-[var(--text-primary)]">No Active Feedback Form</h2>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Feedback categories are not configured yet. Please contact admin.
        </p>
      </section>
    )
  }

  if (!feedbackType) {
    return (
      <section className="glass-panel p-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">Feedback Access</p>
        <h2 className="mt-2 text-2xl font-semibold text-[var(--text-primary)]">
          Are you Alumni or Active Student?
        </h2>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Choose your profile to load the right feedback form.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => selectFeedbackType('student')}
            className="rounded-xl bg-gradient-to-r from-[var(--brand)] to-[var(--brand-2)] px-5 py-2 text-sm font-semibold text-white shadow-[var(--soft-shadow)] transition hover:opacity-90"
          >
            Active Student
          </button>
          <button
            type="button"
            onClick={() => selectFeedbackType('alumni')}
            className="surface-soft rounded-xl border border-[color:color-mix(in_oklab,var(--brand)_34%,white_66%)] px-5 py-2 text-sm font-semibold text-[var(--text-primary)] transition hover:opacity-90"
          >
            Alumni
          </button>
        </div>
      </section>
    )
  }

  if (feedbackType === 'alumni') {
    const answered = safeAlumniQuestions.filter((item) => Number.isInteger(alumniResponses[item.id])).length

    return (
      <section className="glass-panel space-y-6 p-6 sm:p-8">
        <header>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">Alumni Feedback</p>
          <h2 className="mt-2 text-2xl font-semibold text-[var(--text-primary)]">Post-Graduation Reflection</h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">{answered}/3 fields rated</p>
        </header>

        <div className="space-y-5">
          {safeAlumniQuestions.map((question) => (
            <article key={question.id} className="surface-soft rounded-2xl p-4">
              <p className="text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)]">{question.label}</p>
              <h3 className="mt-1 text-base font-medium text-[var(--text-primary)]">{question.text}</h3>
              <div className="mt-3">
                <RatingInput
                  value={alumniResponses[question.id] ?? 0}
                  onChange={(value) =>
                    setAlumniResponses((prev) => ({
                      ...prev,
                      [question.id]: value,
                    }))
                  }
                />
              </div>
            </article>
          ))}
        </div>

        <div className="space-y-2">
          <label htmlFor="alumni-comment" className="text-sm font-semibold text-[var(--text-primary)]">
            Optional comment
          </label>
          <textarea
            id="alumni-comment"
            rows={4}
            value={alumniComment}
            onChange={(event) => setAlumniComment(event.target.value)}
            className="surface-soft w-full rounded-2xl border border-[color:color-mix(in_oklab,var(--brand)_34%,white_66%)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--brand)]"
            placeholder="Describe your transition to industry, support quality, or suggestions..."
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={submitAlumniForm}
            className="rounded-xl bg-gradient-to-r from-[var(--brand)] to-[var(--brand-2)] px-5 py-2 text-sm font-semibold text-white shadow-[var(--soft-shadow)] transition hover:opacity-90"
          >
            Submit Alumni Feedback
          </button>
          <button
            type="button"
            onClick={() => setFeedbackType(null)}
            className="surface-soft rounded-xl border border-[color:color-mix(in_oklab,var(--brand)_34%,white_66%)] px-5 py-2 text-sm font-semibold text-[var(--text-primary)] transition hover:opacity-90"
          >
            Change Profile
          </button>
        </div>

        {alumniMessage ? <p className="text-sm text-[var(--text-secondary)]">{alumniMessage}</p> : null}
        
        <div className="flex items-center gap-3 pt-4 border-t border-white/20">
          <input
            type="checkbox"
            id="anonymous-alumni"
            checked={isAnonymous}
            onChange={(e) => setIsAnonymous(e.target.checked)}
            className="h-4 w-4 rounded border-gray-300 text-[var(--brand)] focus:ring-[var(--brand)]"
          />
          <label htmlFor="anonymous-alumni" className="text-sm font-semibold text-[color:color-mix(in_oklab,var(--text-primary)_80%,transparent)]">
            Submit Anonymously (Hide my name and roll number)
          </label>
        </div>
      </section>
    )
  }

  if (categoryIndex >= safeCategories.length) {
    return (
      <section className="glass-panel p-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">Submission Complete</p>
        <h2 className="mt-2 text-2xl font-semibold text-[var(--text-primary)]">Thank You For Your Feedback</h2>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          You have submitted all categories. You can revisit anytime and update your responses.
        </p>
        <button
          type="button"
          onClick={onGoDashboard}
          className="mt-5 rounded-xl bg-gradient-to-r from-[var(--brand)] to-[var(--brand-2)] px-5 py-2 text-sm font-semibold text-white shadow-[var(--soft-shadow)] transition hover:opacity-90"
        >
          Go Back To Dashboard
        </button>
        <button
          type="button"
          onClick={() => {
            setFeedbackType(null)
            setCategoryIndex(0)
            setQuestionIndex(0)
            setRatings({})
            setComment('')
            setError('')
          }}
          className="surface-soft mt-3 rounded-xl border border-[color:color-mix(in_oklab,var(--brand)_34%,white_66%)] px-5 py-2 text-sm font-semibold text-[var(--text-primary)] transition hover:opacity-90"
        >
          Switch To Alumni Feedback
        </button>
      </section>
    )
  }

  if (!categoryQuestions.length) {
    return (
      <section className="glass-panel p-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">Category Unavailable</p>
        <h2 className="mt-2 text-2xl font-semibold text-[var(--text-primary)]">No Questions In This Category</h2>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          This category has no active questions. Please choose a different profile or contact admin.
        </p>
        <button
          type="button"
          onClick={() => setFeedbackType(null)}
          className="mt-5 rounded-xl bg-gradient-to-r from-[var(--brand)] to-[var(--brand-2)] px-5 py-2 text-sm font-semibold text-white shadow-[var(--soft-shadow)] transition hover:opacity-90"
        >
          Change Profile
        </button>
      </section>
    )
  }

  return (
    <section className="space-y-5">
      <div className="glass-panel p-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-medium text-[var(--text-secondary)]">Active Student Feedback Mode</p>
          <button
            type="button"
            onClick={() => setFeedbackType(null)}
            className="surface-soft rounded-xl border border-[color:color-mix(in_oklab,var(--brand)_34%,white_66%)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition hover:opacity-90"
          >
            Change Profile
          </button>
        </div>
      </div>

      <div className="glass-panel p-5 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <ProgressBar value={categoryProgress} label={`Current Category: ${category.title}`} />
          <ProgressBar value={totalProgress} label="Overall Progress" />
        </div>
        <p className="mt-3 text-sm text-[var(--text-secondary)]">
          {answeredCount}/{categoryQuestions.length} answered in this category.
        </p>
      </div>

      {error ? (
        <div className="rounded-xl border border-rose-300/40 bg-rose-100/60 dark:border-rose-900/40 dark:bg-rose-900/30 px-4 py-3 text-sm text-rose-800 dark:text-rose-300">{error}</div>
      ) : null}

      <FeedbackCard
        category={category}
        question={question}
        questionIndex={questionIndex}
        totalQuestions={categoryQuestions.length}
        rating={ratings[question.id] ?? 0}
        onRate={setRating}
        onPrevious={goPreviousQuestion}
        onNext={goNextQuestion}
        onSubmit={submitCategory}
        comment={comment}
        onCommentChange={setComment}
        submitting={submitting}
        isAnonymous={isAnonymous}
        setIsAnonymous={setIsAnonymous}
      />
    </section>
  )
}

export default FeedbackPage

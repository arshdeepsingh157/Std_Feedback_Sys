import { feedbackCategories } from './questions'

const users = [
  { id: 'u-101', name: 'Ananya', course: 'B.Tech CSE' },
  { id: 'u-102', name: 'Rohan', course: 'MBA' },
  { id: 'u-103', name: 'Sneha', course: 'BBA' },
]

const baseRatings = {
  teacher: [4, 5, 4, 4, 5],
  infrastructure: [3, 4, 4, 3, 4],
  labs: [4, 4, 3, 4, 4],
  course: [4, 4, 5, 4, 4],
  experience: [4, 4, 4, 5, 4],
}

export const generateMockFeedbackEntries = () => {
  const entries = []

  users.forEach((user, userIndex) => {
    feedbackCategories.forEach((category) => {
      const responses = {}
      category.questions.forEach((question, questionIndex) => {
        const raw = baseRatings[category.id][questionIndex] + ((userIndex + questionIndex) % 2 === 0 ? 0 : -1)
        responses[question.id] = Math.max(1, Math.min(5, raw))
      })

      entries.push({
        userId: user.id,
        userName: user.name,
        role: 'student',
        course: user.course,
        categoryId: category.id,
        categoryTitle: category.title,
        responses,
        comment: 'Consistent delivery and useful academic support throughout the term.',
        submittedAt: new Date(Date.now() - (userIndex + 1) * 86400000).toISOString(),
      })
    })
  })

  return entries
}

export const mockAlumniEntries = [
  {
    userId: 'al-201',
    userName: 'Aman Verma',
    role: 'alumni',
    course: 'B.Tech CSE',
    responses: { a1: 4, a2: 4, a3: 5 },
    comment: 'The practical projects helped me transition into product engineering roles smoothly.',
    submittedAt: new Date(Date.now() - 5 * 86400000).toISOString(),
  },
]

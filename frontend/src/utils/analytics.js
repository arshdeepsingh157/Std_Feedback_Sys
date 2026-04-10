import {
  courses,
  feedbackCategories,
  infrastructureAspects,
  teachers,
} from '../data/questions'

const average = (values) => {
  if (!values.length) return 0
  const total = values.reduce((acc, value) => acc + value, 0)
  return Number((total / values.length).toFixed(2))
}

export const getEntryAverage = (entry) => {
  const ratings = Object.values(entry.responses || {})
  return average(ratings)
}

export const getCategoryAverages = (entries) => {
  return feedbackCategories.map((category) => {
    const categoryEntries = entries.filter((entry) => entry.categoryId === category.id)
    const values = categoryEntries.map(getEntryAverage)
    return {
      id: category.id,
      category: category.title,
      average: average(values),
      submissions: categoryEntries.length,
    }
  })
}

export const getCourseAverages = (entries) => {
  return courses.map((course) => {
    const courseEntries = entries.filter((entry) => entry.course === course)
    const values = courseEntries.map(getEntryAverage)
    return {
      course,
      average: average(values),
      submissions: courseEntries.length,
    }
  })
}

export const getOverallCompletion = (entries, userId) => {
  const submittedCategories = new Set(
    entries.filter((entry) => entry.userId === userId).map((entry) => entry.categoryId),
  )
  return Math.round((submittedCategories.size / feedbackCategories.length) * 100)
}

export const getRecentActivities = (entries, alumniEntries) => {
  const feedbackActivity = entries.map((entry) => ({
    id: `feedback-${entry.userId}-${entry.categoryId}`,
    text: `${entry.userName} submitted ${entry.categoryTitle}`,
    timestamp: entry.submittedAt,
  }))

  const alumniActivity = alumniEntries.map((entry) => ({
    id: `alumni-${entry.userId}`,
    text: `${entry.userName} submitted Alumni Feedback`,
    timestamp: entry.submittedAt,
  }))

  return [...feedbackActivity, ...alumniActivity]
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .slice(0, 7)
}

export const getRankingData = (entries) => {
  const teacherCategoryEntries = entries.filter((entry) => entry.categoryId === 'teacher')
  const courseCategoryEntries = entries.filter((entry) => entry.categoryId === 'course')
  const infraCategoryEntries = entries.filter((entry) => entry.categoryId === 'infrastructure')

  const teacherBase = average(teacherCategoryEntries.map(getEntryAverage)) || 3.5
  const courseBase = average(courseCategoryEntries.map(getEntryAverage)) || 3.6
  const infraBase = average(infraCategoryEntries.map(getEntryAverage)) || 3.4

  const teacherRank = teachers
    .map((teacher, index) => ({
      name: teacher,
      score: Number((teacherBase + 0.34 - index * 0.17).toFixed(2)),
    }))
    .sort((a, b) => b.score - a.score)

  const courseRank = courses
    .map((course, index) => ({
      name: course,
      score: Number((courseBase + 0.28 - index * 0.14).toFixed(2)),
    }))
    .sort((a, b) => b.score - a.score)

  const infraRank = infrastructureAspects
    .map((aspect, index) => ({
      name: aspect,
      score: Number((infraBase + 0.31 - index * 0.16).toFixed(2)),
    }))
    .sort((a, b) => b.score - a.score)

  return {
    teacherRank,
    courseRank,
    infraRank,
  }
}

export const STORAGE_KEYS = {
  THEME: 'edu_feedback_theme',
  USER: 'edu_feedback_user',
  FEEDBACK: 'edu_feedback_entries',
  ALUMNI: 'edu_feedback_alumni_entries',
  ACTIVE_SECTION: 'edu_feedback_active_section',
  FORM_CATEGORIES: 'edu_feedback_form_categories',
  FORM_ALUMNI_QUESTIONS: 'edu_feedback_form_alumni_questions',
  FEEDBACK_STATUS_OPEN: 'edu_feedback_status_open',
  FEEDBACK_DRAFTS: 'edu_feedback_drafts',
}

export const safeRead = (key, fallback) => {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

export const safeWrite = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value))
}

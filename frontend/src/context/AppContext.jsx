import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { alumniQuestions, feedbackCategories } from '../data/questions'
import { generateMockFeedbackEntries, mockAlumniEntries } from '../data/mockData'
import { getOverallCompletion } from '../utils/analytics'
import { STORAGE_KEYS, safeRead, safeWrite } from '../utils/storage'

const AppContext = createContext(null)
const STUDENT_DEFAULT_NAME = 'Aarav Kumar'
const ADMIN_NAME = 'Harshdeep'

const defaultUser = {
  id: 'u-current',
  name: STUDENT_DEFAULT_NAME,
  studentName: STUDENT_DEFAULT_NAME,
  role: 'student',
  course: 'B.Tech CSE',
  email: 'aarav.kumar@example.edu',
  department: 'Computer Science and Engineering',
  rollNumber: 'CSE-2022-101',
  semester: '6',
  batch: '2022-2026',
  profilePic: '',
}

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => safeRead(STORAGE_KEYS.THEME, 'light'))
  const [user, setUser] = useState(() => safeRead(STORAGE_KEYS.USER, null))
  const [activeSection, setActiveSection] = useState(() =>
    safeRead(STORAGE_KEYS.ACTIVE_SECTION, 'dashboard'),
  )
  const [feedbackEntries, setFeedbackEntries] = useState(() => {
    const saved = safeRead(STORAGE_KEYS.FEEDBACK, [])
    return saved.length ? saved : generateMockFeedbackEntries()
  })
  const [formCategories, setFormCategories] = useState(() => {
    const saved = safeRead(STORAGE_KEYS.FORM_CATEGORIES, feedbackCategories)
    const valid =
      Array.isArray(saved) &&
      saved.some((item) => item && typeof item.id === 'string' && Array.isArray(item.questions))
    return valid ? saved : feedbackCategories
  })
  const [formAlumniQuestions, setFormAlumniQuestions] = useState(() => {
    const saved = safeRead(STORAGE_KEYS.FORM_ALUMNI_QUESTIONS, alumniQuestions)
    const valid = Array.isArray(saved) && saved.some((item) => item && typeof item.id === 'string')
    return valid ? saved : alumniQuestions
  })
  const [alumniEntries, setAlumniEntries] = useState(() => {
    const saved = safeRead(STORAGE_KEYS.ALUMNI, [])
    return saved.length ? saved : mockAlumniEntries
  })
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(() => safeRead(STORAGE_KEYS.FEEDBACK_STATUS_OPEN, true))
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  useEffect(() => {
    safeWrite(STORAGE_KEYS.FEEDBACK_STATUS_OPEN, isFeedbackOpen)
  }, [isFeedbackOpen])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    safeWrite(STORAGE_KEYS.THEME, theme)
  }, [theme])

  useEffect(() => {
    safeWrite(STORAGE_KEYS.USER, user)
  }, [user])

  useEffect(() => {
    safeWrite(STORAGE_KEYS.ACTIVE_SECTION, activeSection)
  }, [activeSection])

  useEffect(() => {
    safeWrite(STORAGE_KEYS.FEEDBACK, feedbackEntries)
  }, [feedbackEntries])

  useEffect(() => {
    safeWrite(STORAGE_KEYS.FORM_CATEGORIES, formCategories)
  }, [formCategories])

  useEffect(() => {
    safeWrite(STORAGE_KEYS.FORM_ALUMNI_QUESTIONS, formAlumniQuestions)
  }, [formAlumniQuestions])

  useEffect(() => {
    safeWrite(STORAGE_KEYS.ALUMNI, alumniEntries)
  }, [alumniEntries])

  const submitFeedback = ({ category, responses, comment, isAnonymous }) => {
    if (!user) return

    const nextEntry = {
      userId: isAnonymous ? 'u-anonymous' : user.id,
      userName: isAnonymous ? 'Anonymous' : user.name,
      role: user.role,
      course: user.course,
      categoryId: category.id,
      categoryTitle: category.title,
      responses,
      comment,
      submittedAt: new Date().toISOString(),
    }

    setFeedbackEntries((prev) => {
      const withoutCurrent = prev.filter(
        (entry) => !(entry.userId === user.id && entry.categoryId === category.id)
      )
      return [nextEntry, ...withoutCurrent]
    })
  }

  const submitAlumniFeedback = ({ responses, comment, isAnonymous }) => {
    if (!user) return

    const nextEntry = {
      userId: isAnonymous ? 'u-anonymous' : user.id,
      userName: isAnonymous ? 'Anonymous' : user.name,
      role: 'alumni',
      course: user.course,
      responses,
      comment,
      submittedAt: new Date().toISOString(),
    }

    setAlumniEntries((prev) => {
      const withoutCurrent = prev.filter((entry) => entry.userId !== user.id)
      return [nextEntry, ...withoutCurrent]
    })
  }

  const toggleAuth = () => {
    if (user) {
      setUser(null)
      setActiveSection('dashboard')
      return
    }
  }

  const login = (role) => {
    if (role === 'admin') {
      setUser({
        ...defaultUser,
        role: 'admin',
        name: ADMIN_NAME,
        profilePic: '',
      })
    } else {
      setUser(defaultUser)
    }
    setActiveSection('dashboard')
  }

  const switchRole = () => {
    if (!user) return
    const nextRole = user.role === 'admin' ? 'student' : 'admin'

    if (nextRole === 'admin') {
      setUser({
        ...user,
        studentName: user.name || user.studentName || STUDENT_DEFAULT_NAME,
        role: 'admin',
        name: ADMIN_NAME,
        profilePic: '',
      })
      setActiveSection('dashboard')
      return
    }

    setUser({
      ...user,
      name: user.studentName || STUDENT_DEFAULT_NAME,
      role: nextRole,
    })
    setActiveSection('dashboard')
  }

  const completion = useMemo(() => {
    if (!user) return 0
    return getOverallCompletion(feedbackEntries, user.id)
  }, [feedbackEntries, user])

  const studentSubmissionCount = useMemo(() => {
    if (!user) return 0
    return feedbackEntries.filter((entry) => entry.userId === user.id).length
  }, [feedbackEntries, user])

  const sections = useMemo(() => {
    if (user?.role === 'admin') {
      return [
        { id: 'dashboard', label: 'Dashboard' },
        { id: 'feedback', label: 'Feedback' },
        { id: 'reports', label: 'Reports' },
        { id: 'ranking', label: 'Ranking' },
      ]
    }

    return [
      { id: 'dashboard', label: 'Dashboard' },
      { id: 'feedback', label: 'Feedback' },
      { id: 'my-submissions', label: 'My Submissions' },
      { id: 'profile-settings', label: 'Profile Settings' },
    ]
  }, [user?.role])

  useEffect(() => {
    const validSection = sections.some((section) => section.id === activeSection)
    if (!validSection) {
      setActiveSection('dashboard')
    }
  }, [activeSection, sections])

  const value = {
    theme,
    setTheme,
    user,
    setUser,
    activeSection,
    setActiveSection,
    sidebarCollapsed,
    setSidebarCollapsed,
    feedbackEntries,
    alumniEntries,
    submitFeedback,
    submitAlumniFeedback,
    login,
    toggleAuth,
    switchRole,
    completion,
    studentSubmissionCount,
    sections,
    categories: formCategories,
    setFormCategories,
    alumniQuestions: formAlumniQuestions,
    setFormAlumniQuestions,
    isFeedbackOpen,
    setIsFeedbackOpen,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used inside AppProvider')
  }
  return context
}

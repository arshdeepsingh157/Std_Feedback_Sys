import { useMemo, useState } from 'react'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import Sidebar from './components/Sidebar'
import { useApp } from './context/AppContext'
import DashboardPage from './pages/DashboardPage'
import FeedbackPage from './pages/FeedbackPage'
import MySubmissionsPage from './pages/MySubmissionsPage'
import ProfileSettingsPage from './pages/ProfileSettingsPage'
import ReportsPage from './pages/ReportsPage'
import RankingPage from './pages/RankingPage'
import LoginPage from './pages/LoginPage'
import { getRankingData } from './utils/analytics'

function App() {
  const {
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
    toggleAuth,
    completion,
    studentSubmissionCount,
    sections,
    categories,
    setFormCategories,
    alumniQuestions,
    setFormAlumniQuestions,
    isFeedbackOpen,
    setIsFeedbackOpen,
    login,
  } = useApp()

  const [mobileSidebar, setMobileSidebar] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedCourse, setSelectedCourse] = useState('all')

  const ranking = useMemo(() => getRankingData(feedbackEntries), [feedbackEntries])

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return (
          <DashboardPage
            user={user}
            completion={completion}
            submissionCount={studentSubmissionCount}
            feedbackEntries={feedbackEntries}
            alumniEntries={alumniEntries}
          />
        )
      case 'feedback':
        return (
          <FeedbackPage
            categories={categories}
            setCategories={setFormCategories}
            alumniQuestions={alumniQuestions}
            setAlumniQuestions={setFormAlumniQuestions}
            submitFeedback={submitFeedback}
            submitAlumniFeedback={submitAlumniFeedback}
            user={user}
            onGoDashboard={() => setActiveSection('dashboard')}
            isFeedbackOpen={isFeedbackOpen}
            setIsFeedbackOpen={setIsFeedbackOpen}
          />
        )
      case 'my-submissions':
        return <MySubmissionsPage user={user} feedbackEntries={feedbackEntries} alumniEntries={alumniEntries} />
      case 'profile-settings':
        return <ProfileSettingsPage user={user} setUser={setUser} />
      case 'reports':
        return (
          <ProtectedRoute user={user} allow={user?.role === 'admin'}>
            <ReportsPage
              feedbackEntries={feedbackEntries}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              selectedCourse={selectedCourse}
              setSelectedCourse={setSelectedCourse}
            />
          </ProtectedRoute>
        )
      case 'ranking':
        return (
          <ProtectedRoute user={user} allow={user?.role === 'admin'}>
            <RankingPage ranking={ranking} />
          </ProtectedRoute>
        )
      default:
        return null
    }
  }

  if (!user) {
    return <LoginPage onLogin={login} />
  }

  return (
    <div className="min-h-svh bg-[var(--background)] pb-6">
      <div className="fixed inset-0 -z-10">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      <Navbar
        user={user}
        onAuthToggle={toggleAuth}
        onMenuToggle={() => setMobileSidebar((prev) => !prev)}
      />

      <div className="mx-auto mt-4 grid max-w-[1300px] gap-4 px-4 md:mt-6 md:grid-cols-[auto_1fr] md:px-6 lg:px-10">
        <Sidebar
          sections={sections}
          activeSection={activeSection}
          collapsed={sidebarCollapsed}
          mobileOpen={mobileSidebar}
          onToggle={() => setSidebarCollapsed((prev) => !prev)}
          onSelectSection={(section) => {
            setActiveSection(section)
            setMobileSidebar(false)
          }}
        />

        <main className="min-h-[80svh] space-y-4">{renderSection()}</main>
      </div>
    </div>
  )
}

export default App

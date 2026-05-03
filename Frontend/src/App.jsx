import { useState, useEffect } from 'react'
import { AuthProvider, useAuth } from './context/AuthContext'
import Login from './pages/Login'
import Register from './pages/Register'
import Layout from './components/Layout'
import StudentDashboard from './pages/StudentDashboard'
import TeacherDashboard from './pages/TeacherDashboard'
import AdminDashboard from './pages/AdminDashboard'
import ProfilePage from './pages/ProfilePage'
import CoursesPage from './pages/CoursesPage'
import NotificationsPage from './pages/NotificationsPage'
import './App.css'

function MainApp() {
  const { isAuthenticated, userRole, loading } = useAuth()
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [currentCourseId, setCurrentCourseId] = useState(null)
  const [mode, setMode] = useState('login')

  if (loading) {
    return <div className="loading">Loading...</div>
  }

  if (!isAuthenticated) {
    return (
      <>
        <header className="auth-header">
          <nav>
            <button
              type="button"
              className={mode === 'login' ? 'active-tab' : ''}
              onClick={() => setMode('login')}
            >
              Connexion
            </button>
            <button
              type="button"
              className={mode === 'register' ? 'active-tab' : ''}
              onClick={() => setMode('register')}
            >
              Inscription
            </button>
          </nav>
        </header>

        {mode === 'login' ? <Login /> : <Register />}
      </>
    )
  }

  // Render appropriate dashboard based on role
  const renderContent = () => {
    switch (currentPage) {
      case 'dashboard':
        if (userRole === 'PROFESSEUR') {
          return <TeacherDashboard />
        } else if (userRole === 'ADMIN') {
          return <AdminDashboard />
        } else {
          return <StudentDashboard />
        }
      case 'courses':
        return <CoursesPage />
      case 'notifications':
        return <NotificationsPage />
      case 'profile':
        return <ProfilePage />
      case 'homework':
        return <TeacherDashboard />
      case 'users':
        return <AdminDashboard />
      default:
        return <StudentDashboard />
    }
  }

  return (
    <Layout currentPage={currentPage} onPageChange={setCurrentPage}>
      {renderContent()}
    </Layout>
  )
}

function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  )
}

export default App

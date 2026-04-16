
import { useState } from 'react'
import './App.css'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'

function App() {
  const [mode, setMode] = useState('login')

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

export default App

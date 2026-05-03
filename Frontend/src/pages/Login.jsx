import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

function Login() {
    const { login, error, loading } = useAuth()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [message, setMessage] = useState(null)

    const handleSubmit = async (event) => {
        event.preventDefault()
        setMessage(null)

        const result = await login(email, password)
        if (result.success) {
            setMessage('Connexion réussie. Redirection...')
        }
    }

    return (
        <main className="login-page">
            <section className="login-card">
                <div className="login-header">
                    <div className="eyebrow">Connexion sécurisée</div>
                    <h1>Bienvenue</h1>
                    <p>Utilisez votre adresse email et votre mot de passe pour accéder à votre compte.</p>
                </div>

                {error && <div className="login-message error">{error}</div>}
                {message && <div className="login-message success">{message}</div>}

                <form onSubmit={handleSubmit} className="login-form">
                    <div className="form-group">
                        <label htmlFor="login-email">Email</label>
                        <input
                            id="login-email"
                            type="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            placeholder="votre@email.com"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="login-password">Mot de passe</label>
                        <input
                            id="login-password"
                            type="password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            placeholder="Mot de passe"
                            required
                        />
                    </div>

                    <button type="submit" className="login-button" disabled={loading}>
                        {loading ? 'Connexion...' : 'Se connecter'}
                    </button>
                </form>
            </section>
        </main>
    )
}

export default Login

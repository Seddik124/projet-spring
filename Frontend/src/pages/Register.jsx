import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

function Register() {
    const { register, error, loading } = useAuth()
    const [nom, setNom] = useState('')
    const [prenom, setPrenom] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [role, setRole] = useState('ETUDIANT')
    const [message, setMessage] = useState(null)

   const handleSubmit = async (event) => {
    event.preventDefault()
    setMessage(null)

    const result = await register(nom, prenom, email, password, role)
    if (result.success && result.pending) {
        setMessage('✅ Votre compte a été créé ! En attente d\'approbation par l\'administrateur.')
        // Vider le formulaire
        setNom('')
        setPrenom('')
        setEmail('')
        setPassword('')
    } else if (result.success) {
        setMessage('Inscription réussie. Redirection...')
    } else {
        setMessage(result.error || 'Erreur lors de l\'inscription')
    }
}

    return (
        <main className="login-page">
            <section className="login-card">
                <div className="login-header">
                    <div className="eyebrow">Inscription</div>
                    <h1>Créez votre compte</h1>
                    <p>Complétez les informations ci-dessous pour rejoindre la plateforme.</p>
                </div>

                {error && <div className="login-message error">{error}</div>}
                {message && <div className="login-message success">{message}</div>}

                <form onSubmit={handleSubmit} className="login-form">
                    <div className="form-group">
                        <label htmlFor="register-lastname">Nom</label>
                        <input
                            id="register-lastname"
                            type="text"
                            value={nom}
                            onChange={(event) => setNom(event.target.value)}
                            placeholder="Nom"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="register-firstname">Prénom</label>
                        <input
                            id="register-firstname"
                            type="text"
                            value={prenom}
                            onChange={(event) => setPrenom(event.target.value)}
                            placeholder="Prénom"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="register-email">Email</label>
                        <input
                            id="register-email"
                            type="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            placeholder="votre@email.com"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="register-password">Mot de passe</label>
                        <input
                            id="register-password"
                            type="password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            placeholder="Mot de passe"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="register-role">Rôle</label>
                        <select
                            id="register-role"
                            value={role}
                            onChange={(event) => setRole(event.target.value)}
                        >
                            <option value="ETUDIANT">Étudiant</option>
                            <option value="PROFESSEUR">Professeur</option>
                        </select>
                    </div>

                    <button type="submit" className="login-button" disabled={loading}>
                        {loading ? 'Inscription...' : 'S\'inscrire'}
                    </button>
                </form>
            </section>
        </main>
    )
}

export default Register

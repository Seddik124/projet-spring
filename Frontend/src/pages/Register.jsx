import { useState } from 'react'
function Register() {
    const [nom, setNom] = useState('')
    const [prenom, setPrenom] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [role, setRole] = useState('ETUDIANT')
    const [message, setMessage] = useState(null)
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (event) => {
        event.preventDefault()
        setMessage(null)
        setLoading(true)

        try {
            const response = await fetch('http://localhost:8082/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    nom,
                    prenom,
                    email,
                    motDePasse: password,
                    role,
                }),
            })

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.message || 'Inscription échouée')
            }

            localStorage.setItem('authToken', data.token)
            setMessage('Inscription réussie. Token stocké en localStorage.')
        } catch (error) {
            setMessage(error.message || 'Erreur lors de l’inscription')
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="login-page">
            <section className="login-card">
                <h1>Inscription</h1>
                <p>Créez un compte en renseignant vos informations.</p>

                <form onSubmit={handleSubmit}>
                    <label>
                        Nom
                        <input
                            type="text"
                            value={nom}
                            onChange={(event) => setNom(event.target.value)}
                            placeholder="Nom"
                            required
                        />
                    </label>

                    <label>
                        Prénom
                        <input
                            type="text"
                            value={prenom}
                            onChange={(event) => setPrenom(event.target.value)}
                            placeholder="Prénom"
                            required
                        />
                    </label>

                    <label>
                        Email
                        <input
                            type="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            placeholder="votre@email.com"
                            required
                        />
                    </label>

                    <label>
                        Mot de passe
                        <input
                            type="password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            placeholder="Mot de passe"
                            required
                        />
                    </label>

                    <label>
                        Rôle
                        <select value={role} onChange={(event) => setRole(event.target.value)}>
                            <option value="ETUDIANT">Étudiant</option>
                            <option value="PROFESSEUR">Professeur</option>
                        </select>
                    </label>

                    <button type="submit" disabled={loading}>
                        {loading ? 'Inscription...' : 'S’inscrire'}
                    </button>
                </form>

                {message && <div className="login-message">{message}</div>}
            </section>
        </main>
    )
}

export default Register

import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { utilisateurAPI } from '../services/apiService'
import '../styles/Pages.css'

export default function ProfilePage() {
    const { user, setError } = useAuth()
    const [isEditing, setIsEditing] = useState(false)
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        nom: user?.nom || '',
        prenom: user?.prenom || '',
        motDePasse: '',
    })
    const [successMessage, setSuccessMessage] = useState('')

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setSuccessMessage('')
        try {
            await utilisateurAPI.modifierProfil(
                formData.nom,
                formData.prenom,
                formData.motDePasse
            )
            setSuccessMessage('Profile updated successfully!')
            setFormData(prev => ({ ...prev, motDePasse: '' }))
            setIsEditing(false)
            setTimeout(() => setSuccessMessage(''), 3000)
        } catch (err) {
            setError('Failed to update profile: ' + err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="page-container">
            <h2>My Profile</h2>

            {successMessage && <div className="success-message">{successMessage}</div>}

            <div className="profile-card">
                <div className="profile-header">
                    <div className="profile-avatar">
                        {user?.prenom?.charAt(0)}{user?.nom?.charAt(0)}
                    </div>
                    <div className="profile-info">
                        <h3>{user?.prenom} {user?.nom}</h3>
                        <p className="email">{user?.email}</p>
                        <p className="role">{user?.role}</p>
                    </div>
                </div>

                <div className="profile-details">
                    {!isEditing ? (
                        <div>
                            <p><strong>First Name:</strong> {user?.prenom}</p>
                            <p><strong>Last Name:</strong> {user?.nom}</p>
                            <p><strong>Email:</strong> {user?.email}</p>
                            <p><strong>Status:</strong> <span className="badge active">Active</span></p>
                            <p><strong>Member Since:</strong> {new Date(user?.creeLe).toLocaleDateString()}</p>
                            <button className="btn btn-primary" onClick={() => setIsEditing(true)}>
                                Edit Profile
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="edit-form">
                            <div className="form-group">
                                <label>First Name</label>
                                <input
                                    type="text"
                                    name="prenom"
                                    value={formData.prenom}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Last Name</label>
                                <input
                                    type="text"
                                    name="nom"
                                    value={formData.nom}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>New Password (leave empty to keep current)</label>
                                <input
                                    type="password"
                                    name="motDePasse"
                                    value={formData.motDePasse}
                                    onChange={handleInputChange}
                                    placeholder="Enter new password"
                                />
                            </div>

                            <div className="form-actions">
                                <button type="submit" className="btn btn-success" disabled={loading}>
                                    {loading ? 'Saving...' : 'Save Changes'}
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => setIsEditing(false)}
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    )
}

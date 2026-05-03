import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { notificationAPI } from '../services/apiService'
import '../styles/Layout.css'

export default function Layout({ children, currentPage, onPageChange }) {
    const { user, logout, userRole } = useAuth()
    const [sidebarOpen, setSidebarOpen] = useState(true)
    const [notifications, setNotifications] = useState([])
    const [unreadCount, setUnreadCount] = useState(0)
    const [showNotifDropdown, setShowNotifDropdown] = useState(false)

    useEffect(() => {
        const loadNotifications = async () => {
            try {
                const data = await notificationAPI.getNotifications()
                setNotifications(data.slice(0, 5))
                const count = await notificationAPI.getUnreadCount()
                setUnreadCount(count)
            } catch (error) {
                console.error('Failed to load notifications', error)
            }
        }
        loadNotifications()
    }, [])

    const handleLogout = () => {
        logout()
        window.location.reload()
    }

    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: '📊' },
        { id: 'notifications', label: 'Notifications', icon: '🔔' },
        { id: 'profile', label: 'Profile', icon: '👤' },
    ]

    // Add teacher-specific menu items
    if (userRole === 'PROFESSEUR') {
        menuItems.push(
            { id: 'homework', label: 'Homework', icon: '✏️' }
        )
    }

    // Add admin-specific menu items
    if (userRole === 'ADMIN') {
        menuItems.push(
            { id: 'users', label: 'Users Management', icon: '👥' }
        )
    }

    return (
        <div className="layout">
            {/* Top Navigation */}
            <header className="layout-header">
                <button
                    className="sidebar-toggle"
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                >
                    ☰
                </button>
                <h1 className="layout-title">Plateforme Éducative</h1>
                <div className="header-user">
                    <div className="header-notifications">
                        <button
                            className="notifications-button"
                            onClick={() => setShowNotifDropdown(prev => !prev)}
                        >
                            🔔
                            {unreadCount > 0 && <span className="badge">{unreadCount}</span>}
                        </button>
                        {showNotifDropdown && (
                            <div className="notifications-dropdown">
                                <div className="notifications-dropdown-header">
                                    <strong>Notifications</strong>
                                </div>
                                {notifications.length > 0 ? (
                                    notifications.map(item => (
                                        <div key={item.id} className={`notification-item ${item.estLu ? 'read' : 'unread'}`}>
                                            <p>{item.message}</p>
                                            <span>{new Date(item.envoyeLe).toLocaleString()}</span>
                                        </div>
                                    ))
                                ) : (
                                    <div className="empty-state">Aucune notification</div>
                                )}
                            </div>
                        )}
                    </div>
                    <span className="user-name">{user?.prenom} {user?.nom}</span>
                    <span className="user-role">{userRole}</span>
                    <button className="logout-btn" onClick={handleLogout}>
                        Déconnexion
                    </button>
                </div>
            </header>

            <div className="layout-container">
                {/* Sidebar Navigation */}
                <aside className={`layout-sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
                    <nav className="sidebar-nav">
                        {menuItems.map(item => (
                            <button
                                key={item.id}
                                className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
                                onClick={() => onPageChange(item.id)}
                            >
                                <span className="nav-icon">{item.icon}</span>
                                <span className="nav-label">{item.label}</span>
                                {item.id === 'notifications' && unreadCount > 0 && (
                                    <span className="nav-badge">{unreadCount}</span>
                                )}
                            </button>
                        ))}
                    </nav>
                </aside>

                {/* Main Content */}
                <main className="layout-main">
                    {children}
                </main>
            </div>

            {/* Footer */}
            <footer className="app-footer">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3>À propos</h3>
                        <p>Plateforme éducative moderne pour connecter étudiants et professeurs dans un environnement d'apprentissage collaboratif.</p>
                    </div>
                    <div className="footer-section">
                        <h3>Navigation</h3>
                        <ul className="footer-links">
                            <li><a href="#dashboard">📊 Dashboard</a></li>
                            <li><a href="#courses">📚 Cours</a></li>
                            <li><a href="#profile">👤 Profil</a></li>
                            <li><a href="#notifications">🔔 Notifications</a></li>
                        </ul>
                    </div>
                    <div className="footer-section">
                        <h3>Contact</h3>
                        <ul className="footer-links">
                            <li><a href="mailto:support@ecole.com">📧 Support</a></li>
                            <li><a href="#help">❓ Aide</a></li>
                            <li><a href="#privacy">🔒 Confidentialité</a></li>
                        </ul>
                    </div>
                    <div className="footer-section">
                        <h3>Statistiques</h3>
                        <p>Plus de 1000 utilisateurs actifs</p>
                        <p>45 cours disponibles</p>
                        <p>320 publications créées</p>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2024 Plateforme Éducative. Tous droits réservés.</p>
                </div>
            </footer>
        </div>
    )
}

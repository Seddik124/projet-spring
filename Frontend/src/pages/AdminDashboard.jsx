import { useState, useEffect } from 'react'
import { utilisateurAPI, coursAPI } from '../services/apiService'
import '../styles/Dashboard.css'
import '../styles/Pages.css'

export default function AdminDashboard() {
    const [users, setUsers] = useState([])
    const [students, setStudents] = useState([])
    const [teachers, setTeachers] = useState([])
    const [courses, setCourses] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [activeTab, setActiveTab] = useState('overview')
    const [comptesEnAttente, setComptesEnAttente] = useState([])

    useEffect(() => {
        fetchData()
    }, [])

    const fetchData = async () => {
        try {
            setLoading(true)
            const [usersData, studentsData, teachersData, coursesData, enAttenteData] = await Promise.all([
    utilisateurAPI.getTousLesUtilisateurs(),
    utilisateurAPI.getLesEtudiants(),
    utilisateurAPI.getLesProfesseurs(),
    coursAPI.getTousLesCours(),
    utilisateurAPI.getComptesEnAttente(),
])
setUsers(usersData)
setStudents(studentsData)
setTeachers(teachersData)
setCourses(coursesData)
setComptesEnAttente(enAttenteData)
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

const handleApprouver = async (id) => {
    try {
        await utilisateurAPI.approuverCompte(id)
        await fetchData()
    } catch (err) {
        setError('Failed to approve account: ' + err.message)
    }
}

const handleRefuser = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir refuser cette demande ?')) {
        try {
            await utilisateurAPI.refuserCompte(id)
            await fetchData()
        } catch (err) {
            setError('Failed to refuse account: ' + err.message)
        }
    }
}

    const handleDeactivateUser = async (id) => {
        if (window.confirm('Are you sure you want to deactivate this user?')) {
            try {
                await utilisateurAPI.desactiverCompte(id)
                await fetchData()
            } catch (err) {
                setError('Failed to deactivate user: ' + err.message)
            }
        }
    }

    const StatCard = ({ icon, value, label, change, changeType }) => (
        <div className="stat-card">
            <div className="stat-header">
                <div className="stat-icon">{icon}</div>
            </div>
            <h3 className="stat-value">{value}</h3>
            <p className="stat-label">{label}</p>
            {change && (
                <span className={`stat-change ${changeType}`}>
                    {change > 0 ? '↗' : '↘'} {Math.abs(change)}%
                </span>
            )}
        </div>
    )

    if (loading) return (
        <div className="dashboard">
            <div className="loading">
                <div className="loading-spinner"></div>
                <p>Chargement du tableau de bord...</p>
            </div>
        </div>
    )

    return (
        <div className="dashboard">
            <h2>Tableau de Bord Administrateur</h2>
            {error && <div className="error-message">{error}</div>}

            {/* Enhanced Summary Cards */}
            <div className="admin-stats-grid">
                <StatCard
                    icon="👥"
                    value={users.length}
                    label="Utilisateurs Total"
                    change={12}
                    changeType="positive"
                />
                <StatCard
                    icon="🎓"
                    value={students.length}
                    label="Étudiants"
                    change={8}
                    changeType="positive"
                />
                <StatCard
                    icon="👨‍🏫"
                    value={teachers.length}
                    label="Professeurs"
                    change={5}
                    changeType="positive"
                />
                <StatCard
                    icon="📚"
                    value={courses.length}
                    label="Cours Actifs"
                    change={15}
                    changeType="positive"
                />
            </div>

            {/* Enhanced Tabs */}
            <div style={{
                display: 'flex',
                gap: 'var(--spacing-2)',
                marginBottom: 'var(--spacing-6)',
                borderBottom: '1px solid var(--secondary-200)',
                paddingBottom: 'var(--spacing-4)'
            }}>
                {[
                    { id: 'overview', label: 'Aperçu', icon: '📊' },
                    { id: 'users', label: 'Utilisateurs', icon: '👥' },
                    { id: 'courses', label: 'Cours', icon: '📚' },
                    { id: 'logs', label: 'Logs', icon: '📝' }
                    ,{ id: 'demandes', label: `Demandes (${comptesEnAttente.length})`, icon: '⏳' }
                ].map(tab => (
                    <button
                        key={tab.id}
                        className={`btn ${activeTab === tab.id ? 'btn-primary' : 'btn-secondary'}`}
                        onClick={() => setActiveTab(tab.id)}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 'var(--spacing-2)',
                            fontSize: 'var(--font-size-sm)'
                        }}
                    >
                        <span>{tab.icon}</span>
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Overview Tab */}
            {activeTab === 'overview' && (
                <div className="dashboard-grid">
                    <section className="dashboard-section">
                        <h3>Recent Students</h3>
                        <div className="users-list">
                            {students.slice(0, 5).map(student => (
                                <div key={student.id} className="user-card">
                                    <div className="user-info">
                                        <h4>{student.prenom} {student.nom}</h4>
                                        <p>{student.email}</p>
                                        <p className="created-date">Joined: {new Date(student.creeLe).toLocaleDateString()}</p>
                                    </div>
                                    <div className="status">
                                        <span className={student.estActif ? 'badge active' : 'badge inactive'}>
                                            {student.estActif ? 'Active' : 'Inactive'}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="dashboard-section">
                        <h3>Recent Teachers</h3>
                        <div className="users-list">
                            {teachers.slice(0, 5).map(teacher => (
                                <div key={teacher.id} className="user-card">
                                    <div className="user-info">
                                        <h4>{teacher.prenom} {teacher.nom}</h4>
                                        <p>{teacher.email}</p>
                                        <p className="created-date">Joined: {new Date(teacher.creeLe).toLocaleDateString()}</p>
                                    </div>
                                    <div className="status">
                                        <span className={teacher.estActif ? 'badge active' : 'badge inactive'}>
                                            {teacher.estActif ? 'Active' : 'Inactive'}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            )}

            {/* Users Tab */}
            {activeTab === 'users' && (
                <section className="dashboard-section">
                    <h3>All Users</h3>
                    <div className="users-table">
                        <table>
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                    <th>Status</th>
                                    <th>Joined</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map(user => (
                                    <tr key={user.id}>
                                        <td><strong>{user.prenom} {user.nom}</strong></td>
                                        <td>{user.email}</td>
                                        <td><span className="role-badge">{user.role}</span></td>
                                        <td>
                                            <span className={user.estActif ? 'badge active' : 'badge inactive'}>
                                                {user.estActif ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>
                                        <td>{new Date(user.creeLe).toLocaleDateString()}</td>
                                        <td>
                                            {user.estActif && (
                                                <button
                                                    className="btn btn-sm btn-danger"
                                                    onClick={() => handleDeactivateUser(user.id)}
                                                >
                                                    Deactivate
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            )}

            {/* Courses Tab */}
            {activeTab === 'courses' && (
                <section className="dashboard-section">
                    <h3>All Courses</h3>
                    <div className="courses-list">
                        {courses.map(course => (
                            <div key={course.id} className="course-card">
                                <h4>{course.titre}</h4>
                                <p className="course-prof">Teacher: {course.professeur?.prenom} {course.professeur?.nom}</p>
                                <p className="course-code">Code: <strong>{course.codeAcces}</strong></p>
                                <p className="course-desc">{course.description}</p>
                                <div className="course-meta">
                                    <span>Created: {new Date(course.creeLe).toLocaleDateString()}</span>
                                    <span className={course.estActif ? 'badge active' : 'badge inactive'}>
                                        {course.estActif ? 'Active' : 'Inactive'}
                                    </span>
                                </div>
                            </div>
                        ))}
                        {courses.length === 0 && (
                            <p className="empty-state">No courses created yet</p>
                        )}
                    </div>
                </section>
            )}

            {/* Demandes Tab */}
            {activeTab === 'demandes' && (
                <section className="dashboard-section">
                    <h3>Demandes d'inscription en attente</h3>
                    {comptesEnAttente.length > 0 ? (
                        <div className="users-table">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Nom</th>
                                        <th>Email</th>
                                        <th>Rôle</th>
                                        <th>Date</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {comptesEnAttente.map(user => (
                                        <tr key={user.id}>
                                            <td><strong>{user.prenom} {user.nom}</strong></td>
                                            <td>{user.email}</td>
                                            <td><span className="role-badge">{user.role}</span></td>
                                            <td>{new Date(user.creeLe).toLocaleDateString()}</td>
                                            <td style={{display:'flex', gap:'8px'}}>
                                                <button
                                                    className="btn btn-sm btn-success"
                                                    onClick={() => handleApprouver(user.id)}
                                                >
                                                    ✅ Approuver
                                                </button>
                                                <button
                                                    className="btn btn-sm btn-danger"
                                                    onClick={() => handleRefuser(user.id)}
                                                >
                                                    ❌ Refuser
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <p className="empty-state">Aucune demande en attente</p>
                    )}
                </section>
            )}






            
            {/* Account Logs Tab */}
            {activeTab === 'logs' && (
                <section className="dashboard-section">
                    <h3>Account Creation Logs</h3>
                    <div className="logs-list">
                        {[...users].sort((a, b) => new Date(b.creeLe) - new Date(a.creeLe)).map(user => (
                            <div key={user.id} className="log-entry">
                                <div className="log-info">
                                    <span className="log-action">Account Created</span>
                                    <span className="log-user">{user.prenom} {user.nom} ({user.email})</span>
                                    <span className="log-role">{user.role}</span>
                                </div>
                                <div className="log-timestamp">
                                    {new Date(user.creeLe).toLocaleString()}
                                </div>
                            </div>
                        ))}
                        {users.length === 0 && (
                            <p className="empty-state">No account creation logs available</p>
                        )}
                    </div>
                </section>
            )}
        </div>
    )
}

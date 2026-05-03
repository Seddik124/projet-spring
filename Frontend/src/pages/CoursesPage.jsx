import { useState, useEffect } from 'react'
import { coursAPI } from '../services/apiService'
import { useAuth } from '../context/AuthContext'
import FileUpload from '../components/FileUpload'
import '../styles/Pages.css'

export default function CoursesPage() {
    const { userRole, setError } = useAuth()
    const [allCourses, setAllCourses] = useState([])
    const [myCourses, setMyCourses] = useState([])
    const [loading, setLoading] = useState(true)
    const [showFilter, setShowFilter] = useState(false)
    const [searchTerm, setSearchTerm] = useState('')
    const [joinCode, setJoinCode] = useState('')
    const [joiningCourse, setJoiningCourse] = useState(false)

    useEffect(() => {
        fetchCourses()
    }, [])

    const fetchCourses = async () => {
        try {
            setLoading(true)
            const [all, my] = await Promise.all([
                coursAPI.getTousLesCours(),
                userRole === 'PROFESSEUR'
                    ? coursAPI.getMesCours()
                    : coursAPI.getMesInscriptions(),
            ])
            setAllCourses(all)
            setMyCourses(my)
        } catch (err) {
            setError('Failed to fetch courses: ' + err.message)
        } finally {
            setLoading(false)
        }
    }

    const handleJoinCourse = async (e) => {
        e.preventDefault()
        try {
            await coursAPI.rejoindreCours(joinCode)
            setJoinCode('')
            setJoiningCourse(false)
            await fetchCourses()
        } catch (err) {
            setError('Failed to join course: ' + err.message)
        }
    }

    const filteredCourses = allCourses.filter(course =>
        course.titre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.description?.toLowerCase().includes(searchTerm.toLowerCase())
    )

    if (loading) return <div className="page-container">Loading...</div>

    return (
        <div className="page-container">
            <h2>Courses</h2>

            <div className="page-controls">
                <div className="search-box">
                    <input
                        type="text"
                        placeholder="Search courses..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                {userRole !== 'PROFESSEUR' && (
                    <button
                        className="btn btn-primary"
                        onClick={() => setJoiningCourse(!joiningCourse)}
                    >
                        {joiningCourse ? 'Cancel' : 'Join Course'}
                    </button>
                )}
            </div>

            {joiningCourse && (
                <form onSubmit={handleJoinCourse} className="join-form">
                    <input
                        type="text"
                        placeholder="Enter course access code"
                        value={joinCode}
                        onChange={(e) => setJoinCode(e.target.value)}
                        required
                    />
                    <button type="submit" className="btn btn-success">Join</button>
                </form>
            )}

            {/* My Courses Section */}
            <section className="courses-section">
                <h3>
                    {userRole === 'PROFESSEUR' ? 'My Courses' : 'My Enrollments'}
                    ({myCourses.length})
                </h3>
                <div className="courses-grid">
                    {myCourses.length > 0 ? (
                        myCourses.map(course => {
                            const courseData = course.cours || course
                            return (
                                <div key={course.id} className="course-card-large">
                                    <div className="card-header">
                                        <h4>{courseData.titre}</h4>
                                        <span className="status-badge">Active</span>
                                    </div>
                                    <p className="card-description">{courseData.description}</p>
                                    <div className="card-meta">
                                        <p><strong>Teacher:</strong> {courseData.professeur?.prenom} {courseData.professeur?.nom}</p>
                                        <p><strong>Access Code:</strong> {courseData.codeAcces}</p>
                                    </div>
                                    <button className="btn btn-secondary">View Details</button>
                                </div>
                            )
                        })
                    ) : (
                        <p className="empty-state">
                            {userRole === 'PROFESSEUR'
                                ? "You haven't created any courses yet"
                                : "You're not enrolled in any courses"}
                        </p>
                    )}
                </div>
            </section>

            {/* File Upload Section */}
            {myCourses.length > 0 && (
                <section className="courses-section">
                    <h3>📁 Gestion des Fichiers</h3>
                    <p style={{ color: 'var(--secondary-600)', marginBottom: 'var(--spacing-4)' }}>
                        Upload des documents de cours, supports pédagogiques et ressources
                    </p>
                    <FileUpload
                        onFileUpload={async (file) => {
                            // Simulation d'upload - remplacer par l'API réelle
                            console.log('Uploading file:', file.name);
                            await new Promise(resolve => setTimeout(resolve, 1000)); // Simulation
                        }}
                        acceptedTypes=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt,.jpg,.jpeg,.png"
                        maxSize={25}
                    />
                </section>
            )}

            {/* All Courses Section (for discovery) */}
            {userRole !== 'PROFESSEUR' && (
                <section className="courses-section">
                    <h3>Available Courses ({filteredCourses.length})</h3>
                    <div className="courses-grid">
                        {filteredCourses.length > 0 ? (
                            filteredCourses.map(course => (
                                <div key={course.id} className="course-card-large">
                                    <div className="card-header">
                                        <h4>{course.titre}</h4>
                                    </div>
                                    <p className="card-description">{course.description}</p>
                                    <div className="card-meta">
                                        <p><strong>Teacher:</strong> {course.professeur?.prenom} {course.professeur?.nom}</p>
                                    </div>
                                    <button className="btn btn-secondary">Learn More</button>
                                </div>
                            ))
                        ) : (
                            <p className="empty-state">No courses match your search</p>
                        )}
                    </div>
                </section>
            )}
        </div>
    )
}

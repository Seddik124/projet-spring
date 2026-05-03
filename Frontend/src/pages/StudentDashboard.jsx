import { useState, useEffect } from 'react'
import { coursAPI, devoirAPI, publicationAPI, commentaireAPI, submissionAPI } from '../services/apiService'
import '../styles/Dashboard.css'

export default function StudentDashboard() {
    const [courses, setCourses] = useState([])
    const [devoirs, setDevoirs] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [joiningCourse, setJoiningCourse] = useState(false)
    const [joinCode, setJoinCode] = useState('')
    const [activeTab, setActiveTab] = useState('courses')
    const [posts, setPosts] = useState([])
    const [newPost, setNewPost] = useState({ titre: '', description: '' })
    const [newPostFile, setNewPostFile] = useState(null)
    const [commentsByPost, setCommentsByPost] = useState({})
    const [newCommentByPost, setNewCommentByPost] = useState({})
    const [submittingAssignment, setSubmittingAssignment] = useState(null)
    const [submissionFile, setSubmissionFile] = useState(null)
    const [submissionComment, setSubmissionComment] = useState('')
    const [selectedCourse, setSelectedCourse] = useState(null)
    const [courseMaterials, setCourseMaterials] = useState([])

    useEffect(() => {
        fetchData()
    }, [])

    useEffect(() => {
        if (activeTab === 'social') {
            fetchPosts()
        }
    }, [activeTab])

    const fetchData = async () => {
        try {
            setLoading(true)
            const [coursesData, devoirsData] = await Promise.all([
                coursAPI.getMesInscriptions(),
                devoirAPI.tous(),
            ])
            setCourses(coursesData)
            setDevoirs(devoirsData)
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    const fetchPosts = async () => {
        try {
            const postsData = await publicationAPI.getAllPublications()
            setPosts(postsData)
        } catch (err) {
            setError('Failed to fetch posts: ' + err.message)
        }
    }

    const fetchComments = async (postId) => {
        try {
            const comments = await commentaireAPI.getCommentsByPost(postId)
            setCommentsByPost(prev => ({ ...prev, [postId]: comments }))
        } catch (err) {
            setError('Failed to fetch comments: ' + err.message)
        }
    }

    const handleCreatePost = async (e) => {
        e.preventDefault()
        try {
            await publicationAPI.createPublication({
                titre: newPost.titre,
                description: newPost.description,
                fichier: newPostFile,
            })
            setNewPost({ titre: '', description: '' })
            setNewPostFile(null)
            fetchPosts()
        } catch (err) {
            setError('Failed to create post: ' + err.message)
        }
    }

    const handlePostFileChange = (e) => {
        setNewPostFile(e.target.files?.[0] || null)
    }

const handleViewCourse = async (cours) => {
    setSelectedCourse(cours)
    try {
        const materials = await coursAPI.getMaterials(cours.id)
        setCourseMaterials(materials)
    } catch (err) {
        setCourseMaterials([])
    }
}

    const handleToggleLike = async (postId) => {
        try {
            const result = await publicationAPI.toggleLike(postId)
            setPosts(prev => prev.map(post => {
                if (post.id !== postId) return post
                return {
                    ...post,
                    likes: post.likes || [],
                    likesCount: result.likesCount,
                }
            }))
        } catch (err) {
            setError('Failed to toggle like: ' + err.message)
        }
    }

    const handleCreateComment = async (postId) => {
        try {
            const contenu = newCommentByPost[postId]
            if (!contenu) return
            await commentaireAPI.createComment({ publicationId: postId, contenu })
            setNewCommentByPost(prev => ({ ...prev, [postId]: '' }))
            fetchComments(postId)
        } catch (err) {
            setError('Failed to create comment: ' + err.message)
        }
    }

    const handleJoinCourse = async (e) => {
        e.preventDefault()
        try {
            await coursAPI.rejoindreCours(joinCode)
            setJoinCode('')
            setJoiningCourse(false)
            await fetchData()
        } catch (err) {
            setError('Failed to join course: ' + err.message)
        }
    }

    const handleSubmitAssignment = async (e) => {
        e.preventDefault()
        if (!submittingAssignment) return

        try {
            await submissionAPI.submitAssignment(
                submittingAssignment,
                submissionFile,
                submissionComment
            )
            setSubmittingAssignment(null)
            setSubmissionFile(null)
            setSubmissionComment('')
            setError(null)
            alert('Assignment submitted successfully!')
        } catch (err) {
            setError('Failed to submit assignment: ' + err.message)
        }
    }

    const openSubmissionModal = (devoirId) => {
        setSubmittingAssignment(devoirId)
        setSubmissionFile(null)
        setSubmissionComment('')
    }

    const closeSubmissionModal = () => {
        setSubmittingAssignment(null)
        setSubmissionFile(null)
        setSubmissionComment('')
    }

    const upcomingDevoirs = devoirs
        .filter(d => {
            // Only show assignments from courses the student is enrolled in
            const isEnrolled = courses.some(enrollment => enrollment.cours?.id === d.cours?.id)
            // Only show assignments that haven't expired
            const isNotExpired = d.dateLimite && new Date(d.dateLimite) > new Date()
            return isEnrolled && isNotExpired
        })
        .sort((a, b) => new Date(a.dateLimite) - new Date(b.dateLimite))
        .slice(0, 5)

    if (loading) return <div className="dashboard">Loading...</div>

    return (
        <div className="dashboard">
            <h2>Student Dashboard</h2>
            {error && <div className="error-message">{error}</div>}

            {/* Navigation Tabs */}
            <div className="student-tabs">
                <button
                    className={`tab-btn ${activeTab === 'courses' ? 'active' : ''}`}
                    onClick={() => setActiveTab('courses')}
                >
                    My Courses
                </button>
                <button
                    className={`tab-btn ${activeTab === 'social' ? 'active' : ''}`}
                    onClick={() => setActiveTab('social')}
                >
                    Social Feed
                </button>
            </div>

            {/* Courses Interface */}
            {activeTab === 'courses' && (
                <>
                    {/* Summary Cards */}
                    <div className="summary-cards">
                        <div className="card">
                            <h3>{courses.length}</h3>
                            <p>Enrolled Courses</p>
                        </div>
                        <div className="card">
                            <h3>{upcomingDevoirs.length}</h3>
                            <p>Upcoming Assignments</p>
                        </div>
                        <div className="card">
                            <h3>5</h3>
                            <p>Notifications</p>
                        </div>
                    </div>

                    <div className="dashboard-grid">
                        {/* My Courses */}
                        <section className="dashboard-section">
                            <h3>My Courses</h3>
                            <button
                                className="btn btn-primary"
                                onClick={() => setJoiningCourse(!joiningCourse)}
                            >
                                {joiningCourse ? 'Cancel' : 'Join New Course'}
                            </button>

                            {joiningCourse && (
                                <form onSubmit={handleJoinCourse} className="join-course-form">
                                    <input
                                        type="text"
                                        placeholder="Enter course code"
                                        value={joinCode}
                                        onChange={(e) => setJoinCode(e.target.value)}
                                        required
                                    />
                                    <button type="submit" className="btn btn-success">Join</button>
                                </form>
                            )}

                            <div className="courses-list">
                                {courses.length > 0 ? (
                                    courses.map(enrollment => (
                                        <div key={enrollment.id} className="course-card">
                                            <h4>{enrollment.cours?.titre}</h4>
                                            <p className="course-prof">Prof: {enrollment.cours?.professeur?.prenom} {enrollment.cours?.professeur?.nom}</p>
                                            <p className="course-desc">{enrollment.cours?.description}</p>
                                            <p className="course-meta">Code: {enrollment.cours?.codeAcces}</p>
                                            <div className="course-actions">
                                                <button 
    className="btn btn-sm"
    onClick={() => handleViewCourse(enrollment.cours)}
>
    View Course
</button>
                                                <button className="btn btn-sm">View Grades</button>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="empty-state">You are not enrolled in any courses yet</p>
                                )}
                            </div>
                        </section>

                        {/* Upcoming Assignments */}
                        <section className="dashboard-section">
                            <h3>Upcoming Assignments</h3>
                            <div className="assignments-list">
                                {upcomingDevoirs.length > 0 ? (
                                    upcomingDevoirs.map(devoir => (
                                        <div key={devoir.id} className="assignment-card">
                                            <h4>{devoir.titre}</h4>
                                            <p className="course-name">Course: {devoir.cours?.titre}</p>
                                            <p className="assignment-desc">{devoir.consigne?.substring(0, 100)}...</p>
                                            <div className="assignment-meta">
                                                <span className="due-date">
                                                    Due: {new Date(devoir.dateLimite).toLocaleDateString()}
                                                </span>
                                                {devoir.noteMax && (
                                                    <span className="note-max">Max: {devoir.noteMax} pts</span>
                                                )}
                                            </div>
                                            {devoir.fichierUrl && (
                                                <div className="assignment-file">
                                                    <a
                                                        href={`http://localhost:8082${devoir.fichierUrl}`}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="file-link"
                                                    >
                                                        Open assignment attachment
                                                    </a>
                                                </div>
                                            )}
                                            <button
                                                className="btn btn-sm"
                                                onClick={() => openSubmissionModal(devoir.id)}
                                            >
                                                Submit Work
                                            </button>
                                        </div>
                                    ))
                                ) : (
                                    <p className="empty-state">No upcoming assignments</p>
                                )}
                            </div>
                        </section>
                    </div>
                </>
            )}

            {/* Social Dashboard */}
            {activeTab === 'social' && (
                <div className="social-dashboard">
                    {/* Create Post */}
                    <section className="dashboard-section">
                        <h3>Share Something</h3>
                        <form onSubmit={handleCreatePost} className="create-post-form">
                            <input
                                type="text"
                                placeholder="Post title"
                                value={newPost.titre}
                                onChange={(e) => setNewPost({ ...newPost, titre: e.target.value })}
                                required
                            />
                            <textarea
                                placeholder="What's on your mind? Share study tips, old assignments, or course summaries..."
                                value={newPost.description}
                                onChange={(e) => setNewPost({ ...newPost, description: e.target.value })}
                                rows={4}
                            />
                            <input
                                type="file"
                                accept="image/*,video/*,application/pdf,.doc,.docx,.ppt,.pptx"
                                onChange={handlePostFileChange}
                            />
                            <button type="submit" className="btn btn-primary">Post</button>
                        </form>
                    </section>

                    {/* Posts Feed */}
                    <section className="dashboard-section">
                        <h3>Recent Posts</h3>
                        <div className="posts-feed">
                            {posts.length > 0 ? (
                                posts.map(post => (
                                    <div key={post.id} className="post-card">
                                        <div className="post-header">
                                            <h4>{post.titre}</h4>
                                            <span className="post-author">
                                                {post.auteurNom || `${post.auteur?.prenom || ''} ${post.auteur?.nom || ''}`}
                                            </span>
                                            <span className="post-date">
                                                {new Date(post.publieLe).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <p className="post-content">{post.description}</p>
                                        {post.fichierUrl && (
                                            <div className="post-file">
                                                {post.type?.startsWith('image/') ? (
                                                    <img src={`http://localhost:8082${post.fichierUrl}`} alt={post.titre} className="post-image" />
                                                ) : (
                                                    <a href={`http://localhost:8082${post.fichierUrl}`} target="_blank" rel="noreferrer" className="post-file-link">
                                                        Download attached file
                                                    </a>
                                                )}
                                            </div>
                                        )}
                                        <div className="post-actions">
                                            <button className="btn btn-sm" onClick={() => handleToggleLike(post.id)}>
                                                Like ({post.likesCount ?? post.likes?.length ?? 0})
                                            </button>
                                            <button className="btn btn-sm" onClick={() => fetchComments(post.id)}>
                                                Comments
                                            </button>
                                        </div>
                                        <div className="post-comments">
                                            {commentsByPost[post.id]?.map(comment => (
                                                <div key={comment.id} className="comment-item">
                                                    <strong>{comment.auteurPrenom} {comment.auteurNom}</strong>
                                                    <p>{comment.contenu}</p>
                                                </div>
                                            ))}
                                            <div className="comment-form">
                                                <input
                                                    type="text"
                                                    placeholder="Write a comment..."
                                                    value={newCommentByPost[post.id] || ''}
                                                    onChange={(e) => setNewCommentByPost(prev => ({ ...prev, [post.id]: e.target.value }))}
                                                />
                                                <button className="btn btn-sm" type="button" onClick={() => handleCreateComment(post.id)}>
                                                    Post Comment
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="empty-state">
                                    No posts yet. Be the first to share something!
                                </p>
                            )}
                        </div>
                    </section>
                </div>
            )}

            {selectedCourse && (
    <div className="modal-overlay" onClick={() => setSelectedCourse(null)}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>{selectedCourse.titre}</h3>
            <p><strong>Professeur:</strong> {selectedCourse.professeur?.prenom} {selectedCourse.professeur?.nom}</p>
            <p><strong>Description:</strong> {selectedCourse.description}</p>
            <h4>Supports du cours</h4>
            {courseMaterials.length > 0 ? (
                courseMaterials.map(material => (
                    <div key={material.id} style={{border:'1px solid #ddd', padding:'10px', margin:'5px 0', borderRadius:'8px'}}>
                        <strong>{material.titre}</strong>
                        {material.fichierUrl && (
                            <a href={`http://localhost:8082${material.fichierUrl}`}
                               target="_blank" rel="noreferrer"
                               className="btn btn-sm" style={{marginLeft:'10px'}}>
                                Télécharger
                            </a>
                        )}
                    </div>
                ))
            ) : (
                <p>Aucun support disponible pour ce cours</p>
            )}
            <button className="btn btn-secondary" onClick={() => setSelectedCourse(null)}>
                Fermer
            </button>
        </div>
    </div>
)}

            {/* Submission Modal */}
            {submittingAssignment && (
                <div className="modal-overlay" onClick={closeSubmissionModal}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <h3>Submit Assignment</h3>
                        <form onSubmit={handleSubmitAssignment}>
                            <div className="form-group">
                                <label htmlFor="submissionFile">Upload File (optional)</label>
                                <input
                                    type="file"
                                    id="submissionFile"
                                    accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png"
                                    onChange={(e) => setSubmissionFile(e.target.files?.[0] || null)}
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="submissionComment">Comment (optional)</label>
                                <textarea
                                    id="submissionComment"
                                    placeholder="Add any comments for your teacher..."
                                    value={submissionComment}
                                    onChange={(e) => setSubmissionComment(e.target.value)}
                                    rows={4}
                                />
                            </div>
                            <div className="modal-actions">
                                <button type="button" className="btn btn-secondary" onClick={closeSubmissionModal}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    Submit Assignment
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}

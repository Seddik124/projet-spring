import { useState, useEffect } from 'react'
import { coursAPI, devoirAPI, publicationAPI, commentaireAPI, submissionAPI } from '../services/apiService'
import '../styles/Dashboard.css'

export default function TeacherDashboard() {
    const [courses, setCourses] = useState([])
    const [devoirs, setDevoirs] = useState([])
    const [loading, setLoading] = useState(true)
    const [submissions, setSubmissions] = useState([])
    const [error, setError] = useState(null)
    const [showCreateCourse, setShowCreateCourse] = useState(false)
    const [showCreateDevoir, setShowCreateDevoir] = useState(false)
    const [showUploadMaterial, setShowUploadMaterial] = useState(false)
    const [activeTab, setActiveTab] = useState('courses')
    const [posts, setPosts] = useState([])
    const [newPost, setNewPost] = useState({ titre: '', description: '' })
    const [newPostFile, setNewPostFile] = useState(null)
    const [commentsByPost, setCommentsByPost] = useState({})
    const [newCommentByPost, setNewCommentByPost] = useState({})
    const [materialForm, setMaterialForm] = useState({ titre: '', description: '', coursId: '', fichier: null })
    const [formData, setFormData] = useState({
        titre: '',
        description: '',
    })

    
    const [devoirForm, setDevoirForm] = useState({
        titre: '',
        consigne: '',
        noteMax: '',
        dateLimite: '',
        coursId: '',
        fichier: null,
    })
    const [viewingSubmissions, setViewingSubmissions] = useState(null)
    const [materials, setMaterials] = useState([])
    const [selectedCoursForMaterials, setSelectedCoursForMaterials] = useState('')
    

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
                coursAPI.getMesCours(),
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

    const handleCreateCourse = async (e) => {
        e.preventDefault()
        try {
            await coursAPI.creerCours(formData.titre, formData.description)
            setFormData({ titre: '', description: '' })
            setShowCreateCourse(false)
            await fetchData()
        } catch (err) {
            setError('Failed to create course: ' + err.message)
        }
    }

    const handleCreateDevoir = async (e) => {
        e.preventDefault()
        try {
            await devoirAPI.ajouter({
                titre: devoirForm.titre,
                consigne: devoirForm.consigne,
                dateLimite: devoirForm.dateLimite,
                noteMax: parseFloat(devoirForm.noteMax) || null,
                coursId: devoirForm.coursId,
                fichier: devoirForm.fichier,
            })
            setDevoirForm({ titre: '', consigne: '', noteMax: '', dateLimite: '', coursId: '', fichier: null })
            setShowCreateDevoir(false)
            await fetchData()
        } catch (err) {
            setError('Failed to create assignment: ' + err.message)
        }
    }

    const handleDeleteCourse = async (id) => {
        if (window.confirm('Are you sure you want to delete this course?')) {
            try {
                await coursAPI.supprimerCours(id)
                await fetchData()
            } catch (err) {
                setError('Failed to delete course: ' + err.message)
            }
        }
    }

    const handleDeleteDevoir = async (id) => {
        if (window.confirm('Are you sure you want to delete this assignment?')) {
            try {
                await devoirAPI.supprimer(id)
                await fetchData()
            } catch (err) {
                setError('Failed to delete assignment: ' + err.message)
            }
        }
    }

    const handleViewSubmissions = async (devoirId) => {
        try {
            const submissionsData = await submissionAPI.getSubmissionsForAssignment(devoirId)
            setSubmissions(submissionsData)
            setViewingSubmissions(devoirId)
        } catch (err) {
            setError('Failed to fetch submissions: ' + err.message)
        }
    }

    const handleCloseSubmissions = () => {
        setViewingSubmissions(null)
        setSubmissions([])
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
    const fetchMaterials = async (coursId) => {
    if (!coursId) return
    try {
        const data = await coursAPI.getMaterials(coursId)
        setMaterials(data)
    } catch (err) {
        setError('Failed to fetch materials: ' + err.message)
    }
}

    const handleUploadMaterial = async (e) => {
        e.preventDefault()
        try {
            const uploadData = new FormData()
            uploadData.append('titre', materialForm.titre)
            uploadData.append('description', materialForm.description)
            uploadData.append('fichier', materialForm.fichier)

            await coursAPI.uploadMaterial(uploadData, materialForm.coursId)
            setMaterialForm({ titre: '', description: '', coursId: '', fichier: null })
            setShowUploadMaterial(false)
            setError(null)
        } catch (err) {
            setError('Failed to upload material: ' + err.message)
        }
    }

    if (loading) return <div className="dashboard">Loading...</div>

    const teacherDevoirs = devoirs.filter(d => d.professeur?.id)

    return (
        <div className="dashboard">
            <h2>Professor Dashboard</h2>
            {error && <div className="error-message">{error}</div>}

            {/* Navigation Tabs */}
            <div className="teacher-tabs">
                <button
                    className={`tab-btn ${activeTab === 'courses' ? 'active' : ''}`}
                    onClick={() => setActiveTab('courses')}
                >
                    Course Management
                </button>
                <button
                    className={`tab-btn ${activeTab === 'materials' ? 'active' : ''}`}
                    onClick={() => setActiveTab('materials')}
                >
                    Materials
                </button>
                <button
                    className={`tab-btn ${activeTab === 'social' ? 'active' : ''}`}
                    onClick={() => setActiveTab('social')}
                >
                    Social Feed
                </button>
            </div>

            {/* Course Management Tab */}
            {activeTab === 'courses' && (
                <div>
                    {/* Summary Cards */}
                    <div className="summary-cards">
                        <div className="card">
                            <h3>{courses.length}</h3>
                            <p>My Courses</p>
                        </div>
                        <div className="card">
                            <h3>{teacherDevoirs.length}</h3>
                            <p>Total Assignments</p>
                        </div>
                        <div className="card">
                            <h3>0</h3>
                            <p>Pending Submissions</p>
                        </div>
                    </div>

                    <div className="dashboard-grid">
                        {/* My Courses */}
                        <section className="dashboard-section">
                            <h3>My Courses</h3>
                            <button
                                className="btn btn-primary"
                                onClick={() => setShowCreateCourse(!showCreateCourse)}
                            >
                                {showCreateCourse ? 'Cancel' : '+ Create Course'}
                            </button>

                            {showCreateCourse && (
                                <form onSubmit={handleCreateCourse} className="create-form">
                                    <input
                                        type="text"
                                        placeholder="Course Title"
                                        value={formData.titre}
                                        onChange={(e) => setFormData({ ...formData, titre: e.target.value })}
                                        required
                                    />
                                    <textarea
                                        placeholder="Course Description"
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        rows={3}
                                    />
                                    <button type="submit" className="btn btn-success">Create</button>
                                </form>
                            )}

                            <div className="courses-list">
                                {courses.length > 0 ? (
                                    courses.map(course => (
                                        <div key={course.id} className="course-card">
                                            <h4>{course.titre}</h4>
                                            <p className="course-code">Code: <strong>{course.codeAcces}</strong></p>
                                            <p className="course-desc">{course.description}</p>
                                            <p className="course-meta">Created: {new Date(course.creeLe).toLocaleDateString()}</p>
                                            <div className="course-actions">
                                                <button className="btn btn-sm">Manage</button>
                                                <button
                                                    className="btn btn-sm btn-danger"
                                                    onClick={() => handleDeleteCourse(course.id)}
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="empty-state">You haven't created any courses yet</p>
                                )}
                            </div>
                        </section>

                        {/* Create/Manage Assignments */}
                        <section className="dashboard-section">
                            <h3>Assignments</h3>
                            <button
                                className="btn btn-primary"
                                onClick={() => setShowCreateDevoir(!showCreateDevoir)}
                            >
                                {showCreateDevoir ? 'Cancel' : '+ Create Assignment'}
                            </button>

                            {showCreateDevoir && (
                                <form onSubmit={handleCreateDevoir} className="create-form">
                                    <input
                                        type="text"
                                        placeholder="Assignment Title"
                                        value={devoirForm.titre}
                                        onChange={(e) => setDevoirForm({ ...devoirForm, titre: e.target.value })}
                                        required
                                    />
                                    <select
                                        value={devoirForm.coursId}
                                        onChange={(e) => setDevoirForm({ ...devoirForm, coursId: e.target.value })}
                                        required
                                    >
                                        <option value="">Select a Course</option>
                                        {courses.map(course => (
                                            <option key={course.id} value={course.id}>{course.titre}</option>
                                        ))}
                                    </select>
                                    <textarea
                                        placeholder="Assignment Instructions"
                                        value={devoirForm.consigne}
                                        onChange={(e) => setDevoirForm({ ...devoirForm, consigne: e.target.value })}
                                        rows={3}
                                    />
                                    <input
                                        type="date"
                                        value={devoirForm.dateLimite}
                                        onChange={(e) => setDevoirForm({ ...devoirForm, dateLimite: e.target.value })}
                                    />
                                    <input
                                        type="number"
                                        placeholder="Max Points"
                                        value={devoirForm.noteMax}
                                        onChange={(e) => setDevoirForm({ ...devoirForm, noteMax: e.target.value })}
                                        step="0.5"
                                    />
                                    <input
                                        type="file"
                                        accept="application/pdf,.doc,.docx,.ppt,.pptx,image/*,video/*"
                                        onChange={(e) => setDevoirForm({ ...devoirForm, fichier: e.target.files?.[0] || null })}
                                    />
                                    <button type="submit" className="btn btn-success">Create</button>
                                </form>
                            )}

                            <div className="assignments-list">
                                {teacherDevoirs.length > 0 ? (
                                    teacherDevoirs.map(devoir => (
                                        <div key={devoir.id} className="assignment-card">
                                            <h4>{devoir.titre}</h4>
                                            <p className="course-name">Course: {devoir.cours?.titre}</p>
                                            <p className="assignment-desc">{devoir.consigne?.substring(0, 100)}...</p>
                                            <div className="assignment-meta">
                                                {devoir.dateLimite && (
                                                    <span className="due-date">Due: {new Date(devoir.dateLimite).toLocaleDateString()}</span>
                                                )}
                                                {devoir.noteMax && (
                                                    <span className="note-max">Points: {devoir.noteMax}</span>
                                                )}
                                            </div>
                                            {devoir.fichierUrl && (
                                                <div className="assignment-file">
                                                    <a href={`http://localhost:8082${devoir.fichierUrl}`} target="_blank" rel="noreferrer">
                                                        Download assignment attachment
                                                    </a>
                                                </div>
                                            )}
                                            <div className="assignment-actions">
                                                <button
                                                    className="btn btn-sm"
                                                    onClick={() => handleViewSubmissions(devoir.id)}
                                                >
                                                    View Submissions
                                                </button>
                                                <button
                                                    className="btn btn-sm btn-danger"
                                                    onClick={() => handleDeleteDevoir(devoir.id)}
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="empty-state">No assignments created yet</p>
                                )}
                            </div>
                        </section>
                    </div>                </div>)}

            {/* Materials Tab */}
            {activeTab === 'materials' && (
                <section className="dashboard-section">
                    <h3>Upload Course Materials</h3>
                    <button
                        className="btn btn-primary"
                        onClick={() => setShowUploadMaterial(!showUploadMaterial)}
                    >
                        {showUploadMaterial ? 'Cancel' : '+ Upload Material'}
                    </button>

                    {showUploadMaterial && (
                        <form onSubmit={handleUploadMaterial} className="upload-form">
                            <input
                                type="text"
                                placeholder="Material Title"
                                value={materialForm.titre}
                                onChange={(e) => setMaterialForm({ ...materialForm, titre: e.target.value })}
                                required
                            />
                            <select
                                value={materialForm.coursId}
                                onChange={(e) => setMaterialForm({ ...materialForm, coursId: e.target.value })}
                                required
                            >
                                <option value="">Select a Course</option>
                                {courses.map(course => (
                                    <option key={course.id} value={course.id}>{course.titre}</option>
                                ))}
                            </select>
                            <textarea
                                placeholder="Material Description"
                                value={materialForm.description}
                                onChange={(e) => setMaterialForm({ ...materialForm, description: e.target.value })}
                                rows={3}
                            />
                            <input
                                type="file"
                                accept=".pdf,.doc,.docx,.ppt,.pptx,.mp4,.avi,.mov"
                                onChange={(e) => setMaterialForm({ ...materialForm, fichier: e.target.files?.[0] || null })}
                                required
                            />
                            <button type="submit" className="btn btn-success">Upload</button>
                        </form>
                    )}

                    <div className="materials-list">
    <h4>Voir les matériaux d'un cours</h4>
    <select onChange={(e) => {
        setSelectedCoursForMaterials(e.target.value)
        fetchMaterials(e.target.value)
    }}>
        <option value="">-- Sélectionnez un cours --</option>
        {courses.map(course => (
            <option key={course.id} value={course.id}>{course.titre}</option>
        ))}
    </select>

    {materials.length > 0 ? (
        materials.map(material => (
            <div key={material.id} className="material-card" style={{border:'1px solid #ddd', padding:'10px', margin:'10px 0', borderRadius:'8px'}}>
                <h4>{material.titre}</h4>
                <p>{material.description}</p>
                {material.fichierUrl && (
                    <a href={`http://localhost:8082${material.fichierUrl}`}
                       target="_blank" rel="noreferrer"
                       className="btn btn-sm">
                        Télécharger
                    </a>
                )}
            </div>
        ))
    ) : (
        <p className="empty-state">
            {selectedCoursForMaterials 
                ? "Aucun matériau pour ce cours" 
                : "Sélectionnez un cours pour voir ses matériaux"}
        </p>
    )}
</div>
                </section>
            )}

            {/* Social Dashboard */}
            {activeTab === 'social' && (
                <div className="social-dashboard">
                    {/* Create Post */}
                    <section className="dashboard-section">
                        <h3>Share with Students</h3>
                        <form onSubmit={handleCreatePost} className="create-post-form">
                            <input
                                type="text"
                                placeholder="Post title"
                                value={newPost.titre}
                                onChange={(e) => setNewPost({ ...newPost, titre: e.target.value })}
                                required
                            />
                            <textarea
                                placeholder="Share announcements, study tips, or course updates..."
                                value={newPost.description}
                                onChange={(e) => setNewPost({ ...newPost, description: e.target.value })}
                                rows={4}
                            />
                            <input
                                type="file"
                                accept="image/*,video/*,application/pdf,.doc,.docx,.ppt,.pptx"
                                onChange={(e) => setNewPostFile(e.target.files?.[0] || null)}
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
                                    No posts yet. Start sharing with your students!
                                </p>
                            )}
                        </div>
                    </section>
                </div>
            )}

            {/* Submissions Modal */}
            {viewingSubmissions && (
                <div className="modal-overlay" onClick={handleCloseSubmissions}>
                    <div className="modal-content submissions-modal" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>Student Submissions</h3>
                            <button
                                className="close-btn"
                                onClick={handleCloseSubmissions}
                            >
                                ×
                            </button>
                        </div>

                        <div className="submissions-list">
                            {submissions.length > 0 ? (
                                submissions.map(submission => (
                                    <div key={submission.id} className="submission-card">
                                        <div className="submission-header">
                                            <h4>{submission.etudiant?.prenom} {submission.etudiant?.nom}</h4>
                                            <span className="submission-date">
                                                Submitted: {new Date(submission.soumisLe).toLocaleDateString()}
                                            </span>
                                        </div>

                                        {submission.commentaire && (
                                            <div className="submission-comment">
                                                <strong>Comment:</strong>
                                                <p>{submission.commentaire}</p>
                                            </div>
                                        )}

                                        {submission.fichierUrl && (
                                            <div className="submission-file">
                                                <strong>Submitted File:</strong>
                                                <a
                                                    href={`http://localhost:8082${submission.fichierUrl}`}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="file-link"
                                                >
                                                    Download Submission
                                                </a>
                                            </div>
                                        )}

                                        <div className="submission-status">
                                            <span className={`status-badge ${submission.estCorrige ? 'graded' : 'pending'}`}>
                                                {submission.estCorrige ? 'Graded' : 'Pending Review'}
                                            </span>
                                            {submission.note && (
                                                <span className="grade">Grade: {submission.note}/{submission.devoir?.noteMax || 'N/A'}</span>
                                            )}
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="empty-state">No submissions yet for this assignment.</p>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

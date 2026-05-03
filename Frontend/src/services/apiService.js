// API Service - Centralized API calls
const API_BASE = 'http://localhost:8082/api'

// Helper function to get headers with auth token
const getHeaders = () => {
    const token = localStorage.getItem('authToken')
    return {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` }),
    }
}

const getMultipartHeaders = () => {
    const token = localStorage.getItem('authToken')
    return {
        ...(token && { 'Authorization': `Bearer ${token}` }),
    }
}

// ==================== AUTH ====================
export const authAPI = {
    login: async (email, motDePasse) => {
        const response = await fetch(`${API_BASE}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, motDePasse }),
        })
        return response.json()
    },

    register: async (nom, prenom, email, motDePasse, role) => {
    const response = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nom, prenom, email, motDePasse, role }),
    })
    if (!response.ok) {
        const text = await response.text()
        throw new Error(text || 'Registration failed')
    }
    return response.json()
},
}

// ==================== UTILISATEURS ====================
export const utilisateurAPI = {
    getMonProfil: async () => {
        const response = await fetch(`${API_BASE}/utilisateurs/moi`, {
            headers: getHeaders(),
        })
        if (!response.ok) throw new Error('Failed to fetch profile')
        return response.json()
    },

    modifierProfil: async (nom, prenom, motDePasse) => {
        const response = await fetch(`${API_BASE}/utilisateurs/moi`, {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify({ nom, prenom, motDePasse }),
        })
        if (!response.ok) throw new Error('Failed to update profile')
        return response.json()
    },

    getTousLesUtilisateurs: async () => {
        const response = await fetch(`${API_BASE}/utilisateurs`, {
            headers: getHeaders(),
        })
        if (!response.ok) throw new Error('Failed to fetch users')
        return response.json()
    },

    getUtilisateurParId: async (id) => {
        const response = await fetch(`${API_BASE}/utilisateurs/${id}`, {
            headers: getHeaders(),
        })
        if (!response.ok) throw new Error('Failed to fetch user')
        return response.json()
    },

    getLesEtudiants: async () => {
        const response = await fetch(`${API_BASE}/utilisateurs/etudiants`, {
            headers: getHeaders(),
        })
        if (!response.ok) throw new Error('Failed to fetch students')
        return response.json()
    },

    getLesProfesseurs: async () => {
        const response = await fetch(`${API_BASE}/utilisateurs/professeurs`, {
            headers: getHeaders(),
        })
        if (!response.ok) throw new Error('Failed to fetch teachers')
        return response.json()
    },

    desactiverCompte: async (id) => {
        const response = await fetch(`${API_BASE}/utilisateurs/${id}`, {
            method: 'DELETE',
            headers: getHeaders(),
        })
        if (!response.ok) throw new Error('Failed to deactivate account')
        return response.text()
    },
    getComptesEnAttente: async () => {
    const response = await fetch(`${API_BASE}/utilisateurs/en-attente`, {
        headers: getHeaders(),
    })
    if (!response.ok) throw new Error('Failed to fetch pending accounts')
    return response.json()
},

approuverCompte: async (id) => {
    const response = await fetch(`${API_BASE}/utilisateurs/${id}/approuver`, {
        method: 'PUT',
        headers: getHeaders(),
    })
    if (!response.ok) throw new Error('Failed to approve account')
    return response.text()
},

refuserCompte: async (id) => {
    const response = await fetch(`${API_BASE}/utilisateurs/${id}/refuser`, {
        method: 'DELETE',
        headers: getHeaders(),
    })
    if (!response.ok) throw new Error('Failed to refuse account')
    return response.text()
},
}

// ==================== COURS ====================
export const coursAPI = {
    creerCours: async (titre, description) => {
        const response = await fetch(`${API_BASE}/cours`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify({ titre, description }),
        })
        if (!response.ok) throw new Error('Failed to create course')
        return response.json()
    },

    getTousLesCours: async () => {
        const response = await fetch(`${API_BASE}/cours`, {
            headers: getHeaders(),
        })
        if (!response.ok) throw new Error('Failed to fetch courses')
        return response.json()
    },

    getCoursParId: async (id) => {
        const response = await fetch(`${API_BASE}/cours/${id}`, {
            headers: getHeaders(),
        })
        if (!response.ok) throw new Error('Failed to fetch course')
        return response.json()
    },

    getMesCours: async () => {
        const response = await fetch(`${API_BASE}/cours/mes-cours`, {
            headers: getHeaders(),
        })
        if (!response.ok) throw new Error('Failed to fetch my courses')
        return response.json()
    },

    getMesInscriptions: async () => {
        const response = await fetch(`${API_BASE}/cours/mes-inscriptions`, {
            headers: getHeaders(),
        })
        if (!response.ok) throw new Error('Failed to fetch my enrollments')
        return response.json()
    },

    rejoindreCours: async (codeAcces) => {
        const response = await fetch(`${API_BASE}/cours/rejoindre`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify({ codeAcces }),
        })
        if (!response.ok) throw new Error('Failed to join course')
        return response.json()
    },

    supprimerCours: async (id) => {
        const response = await fetch(`${API_BASE}/cours/${id}`, {
            method: 'DELETE',
            headers: getHeaders(),
        })
        if (!response.ok) throw new Error('Failed to delete course')
        return response.text()
    },

    uploadMaterial: async (formData, courseId) => {
    const response = await fetch(`${API_BASE}/cours/${courseId}/supports`, {
        method: 'POST',
        headers: getMultipartHeaders(),
        body: formData,
    })
    if (!response.ok) {
        const payload = await response.text()
        throw new Error(payload || 'Failed to upload material')
    }
    return response.json()
},
    getMaterials: async (courseId) => {
    const response = await fetch(`${API_BASE}/cours/${courseId}/supports`, {
        headers: getHeaders(),
    })
    if (!response.ok) throw new Error('Failed to fetch materials')
    return response.json()
},

}

// ==================== DEVOIRS ====================
export const devoirAPI = {
    ajouter: async (devoir) => {
        const formData = new FormData()
        formData.append('titre', devoir.titre)
        formData.append('consigne', devoir.consigne || '')
        formData.append('dateLimite', devoir.dateLimite || '')
        formData.append('noteMax', devoir.noteMax != null ? devoir.noteMax : '')
        formData.append('coursId', devoir.coursId)
        if (devoir.fichier) {
            formData.append('fichier', devoir.fichier)
        }

        const response = await fetch(`${API_BASE}/assignments`, {
            method: 'POST',
            headers: getMultipartHeaders(),
            body: formData,
        })
        if (!response.ok) {
            const payload = await response.text()
            throw new Error(payload || 'Failed to create homework')
        }
        return response.json()
    },

    tous: async () => {
        const response = await fetch(`${API_BASE}/devoirs`, {
            headers: getHeaders(),
        })
        if (!response.ok) throw new Error('Failed to fetch homework')
        return response.json()
    },

    getById: async (id) => {
        const response = await fetch(`${API_BASE}/devoirs/${id}`, {
            headers: getHeaders(),
        })
        if (!response.ok) throw new Error('Failed to fetch homework')
        return response.json()
    },

    supprimer: async (id) => {
        const response = await fetch(`${API_BASE}/devoirs/${id}`, {
            method: 'DELETE',
            headers: getHeaders(),
        })
        if (!response.ok) throw new Error('Failed to delete homework')
        return response.text()
    },
}

// ==================== SUBMISSIONS ====================
export const submissionAPI = {
    submitAssignment: async (devoirId, fichier, commentaire) => {
        const formData = new FormData()
        formData.append('devoirId', devoirId)
        if (fichier) {
            formData.append('fichier', fichier)
        }
        if (commentaire) {
            formData.append('commentaire', commentaire)
        }

        const response = await fetch(`${API_BASE}/submissions`, {
            method: 'POST',
            headers: getMultipartHeaders(),
            body: formData,
        })
        if (!response.ok) {
            const payload = await response.text()
            throw new Error(payload || 'Failed to submit assignment')
        }
        return response.json()
    },

    getStudentSubmissions: async () => {
        const response = await fetch(`${API_BASE}/submissions/student`, {
            headers: getHeaders(),
        })
        if (!response.ok) throw new Error('Failed to fetch submissions')
        return response.json()
    },

    getSubmissionsForAssignment: async (devoirId) => {
        const response = await fetch(`${API_BASE}/submissions/assignment/${devoirId}`, {
            headers: getHeaders(),
        })
        if (!response.ok) throw new Error('Failed to fetch submissions for assignment')
        return response.json()
    },

    getSubmissionById: async (id) => {
        const response = await fetch(`${API_BASE}/submissions/${id}`, {
            headers: getHeaders(),
        })
        if (!response.ok) throw new Error('Failed to fetch submission')
        return response.json()
    },
}

// ==================== PUBLICATIONS ====================
export const publicationAPI = {
    getAllPublications: async () => {
        const tryFetch = async (path) => {
            const response = await fetch(`${API_BASE}${path}`, {
                headers: getHeaders(),
            })
            if (!response.ok) {
                const payload = await response.text()
                throw new Error(`${response.status} ${response.statusText}: ${payload}`)
            }
            return response.json()
        }

        try {
            return await tryFetch('/publications')
        } catch (err) {
            console.warn('Primary publications route failed, trying posts route:', err.message)
            return await tryFetch('/posts')
        }
    },

    getPublicationsByCours: async (coursId) => {
        const response = await fetch(`${API_BASE}/publications/cours/${coursId}`, {
            headers: getHeaders(),
        })
        if (!response.ok) throw new Error('Failed to fetch course materials')
        return response.json()
    },

    createPublication: async (publication) => {
        const formData = new FormData()
        formData.append('titre', publication.titre)
        formData.append('description', publication.description || '')
        if (publication.coursId) formData.append('coursId', publication.coursId)
        if (publication.fichier) formData.append('fichier', publication.fichier)

        const response = await fetch(`${API_BASE}/publications`, {
            method: 'POST',
            headers: getMultipartHeaders(),
            body: formData,
        })
        if (!response.ok) {
            const payload = await response.text()
            throw new Error(payload || 'Failed to create publication')
        }
        return response.json()
    },

    toggleLike: async (publicationId) => {
        const response = await fetch(`${API_BASE}/posts/${publicationId}/like`, {
            method: 'POST',
            headers: getHeaders(),
        })
        if (!response.ok) throw new Error('Failed to toggle like')
        return response.json()
    },

    getPublicationById: async (id) => {
        const response = await fetch(`${API_BASE}/publications/${id}`, {
            headers: getHeaders(),
        })
        if (!response.ok) throw new Error('Failed to fetch publication')
        return response.json()
    },

    deletePublication: async (id) => {
        const response = await fetch(`${API_BASE}/publications/${id}`, {
            method: 'DELETE',
            headers: getHeaders(),
        })
        if (!response.ok) throw new Error('Failed to delete publication')
        return response.text()
    },
}

// ==================== COMMENTAIRES ====================
export const commentaireAPI = {
    // Récupérer les commentaires d'une publication
    getCommentsByPublication: async (publicationId) => {
        const response = await fetch(`${API_BASE}/publications/${publicationId}/commentaires`, {
            headers: getHeaders(),
        })
        if (!response.ok) throw new Error('Failed to fetch comments')
        return response.json()
    },

    // Alias pour retrocompatibilité (old endpoint)
    getCommentsByPost: async (postId) => {
        const response = await fetch(`${API_BASE}/posts/${postId}/comments`, {
            headers: getHeaders(),
        })
        if (!response.ok) throw new Error('Failed to fetch comments')
        return response.json()
    },

    // Créer un commentaire (méthode générique)
    createComment: async (comment) => {
        if (!comment.publicationId) {
            throw new Error('publicationId is required')
        }

        const response = await fetch(`${API_BASE}/publications/${comment.publicationId}/commentaires`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify({ contenu: comment.contenu }),
        })
        if (!response.ok) throw new Error('Failed to create comment')
        return response.json()
    },

    // Créer un commentaire sur une publication
    createPublicationComment: async (publicationId, contenu) => {
        const response = await fetch(`${API_BASE}/publications/${publicationId}/commentaires`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify({ contenu }),
        })
        if (!response.ok) throw new Error('Failed to create comment')
        return response.json()
    },

    // Créer un commentaire (retrocompatibilité avec old endpoint)
    createPostComment: async (postId, contenu) => {
        const response = await fetch(`${API_BASE}/posts/${postId}/comments`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify({ contenu }),
        })
        if (!response.ok) throw new Error('Failed to create comment')
        return response.json()
    },

    // Supprimer un commentaire d'une publication
    deleteComment: async (publicationId, commentaireId) => {
        const response = await fetch(`${API_BASE}/publications/${publicationId}/commentaires/${commentaireId}`, {
            method: 'DELETE',
            headers: getHeaders(),
        })
        if (!response.ok) throw new Error('Failed to delete comment')
        return response.ok
    },

    // Supprimer un commentaire (retrocompatibilité avec old endpoint)
    deletePostComment: async (postId, commentId) => {
        const response = await fetch(`${API_BASE}/posts/${postId}/comments/${commentId}`, {
            method: 'DELETE',
            headers: getHeaders(),
        })
        if (!response.ok) throw new Error('Failed to delete comment')
        return response.ok
    },
}

export const notificationAPI = {
    getNotifications: async () => {
        const response = await fetch(`${API_BASE}/notifications`, {
            headers: getHeaders(),
        })
        if (!response.ok) throw new Error('Failed to fetch notifications')
        return response.json()
    },

    getUnreadCount: async () => {
        const response = await fetch(`${API_BASE}/notifications/unread-count`, {
            headers: getHeaders(),
        })
        if (!response.ok) throw new Error('Failed to fetch unread count')
        return response.json()
    },

    markAsRead: async (id) => {
        const response = await fetch(`${API_BASE}/notifications/${id}/read`, {
            method: 'PUT',
            headers: getHeaders(),
        })
        if (!response.ok) throw new Error('Failed to mark notification as read')
        return response.text()
    },
}

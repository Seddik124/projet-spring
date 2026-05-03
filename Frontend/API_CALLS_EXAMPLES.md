# Exemples d'Appels API pour les Commentaires

## 1. Structure des DTOs retournées

### CommentaireDTO (réponse du serveur)
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "contenu": "Ceci est un commentaire",
  "ecritLe": "2026-05-03T17:45:00",
  "auteurId": "550e8400-e29b-41d4-a716-446655440001",
  "auteurNom": "Dupont",
  "auteurPrenom": "Jean",
  "publicationId": "550e8400-e29b-41d4-a716-446655440002"
}
```

## 2. Endpoints disponibles

### Créer un commentaire (POST)
```
POST /api/publications/{publicationId}/commentaires
Content-Type: application/json
Authorization: Bearer {JWT_TOKEN}

Body:
{
  "contenu": "Mon commentaire ici"
}
```

### Lister les commentaires (GET)
```
GET /api/publications/{publicationId}/commentaires
Authorization: Bearer {JWT_TOKEN}
```

### Supprimer un commentaire (DELETE)
```
DELETE /api/publications/{publicationId}/commentaires/{commentaireId}
Authorization: Bearer {JWT_TOKEN}
```

---

## 3. Implémentation Frontend avec Fetch

### Service API complet (apiService.js)

```javascript
// apiService.js - Service centralisé pour les appels API

const API_BASE_URL = 'http://localhost:8080/api';

// Récupérer le token JWT depuis localStorage
const getHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  };
};

// ============ COMMENTAIRES API ============

export const getCommentsByPublication = async (publicationId) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/publications/${publicationId}/commentaires`,
      {
        method: 'GET',
        headers: getHeaders()
      }
    );
    
    if (!response.ok) {
      throw new Error(`Erreur ${response.status}: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Erreur lors de la récupération des commentaires:', error);
    throw error;
  }
};

export const createComment = async (publicationId, contenu) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/publications/${publicationId}/commentaires`,
      {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ contenu })
      }
    );
    
    if (!response.ok) {
      throw new Error(`Erreur ${response.status}: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Erreur lors de la création du commentaire:', error);
    throw error;
  }
};

export const deleteComment = async (publicationId, commentaireId) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/publications/${publicationId}/commentaires/${commentaireId}`,
      {
        method: 'DELETE',
        headers: getHeaders()
      }
    );
    
    if (!response.ok) {
      throw new Error(`Erreur ${response.status}: ${response.statusText}`);
    }
    
    return response.ok;
  } catch (error) {
    console.error('Erreur lors de la suppression du commentaire:', error);
    throw error;
  }
};

// ============ AUTRES ENDPOINTS (PUBLICATIONS) ============

export const getPublications = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/posts`, {
      method: 'GET',
      headers: getHeaders()
    });
    
    if (!response.ok) {
      throw new Error(`Erreur ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Erreur lors de la récupération des publications:', error);
    throw error;
  }
};

export const createPublication = async (titre, description, coursId = null, fichier = null) => {
  try {
    const formData = new FormData();
    formData.append('titre', titre);
    formData.append('description', description);
    
    if (coursId) {
      formData.append('coursId', coursId);
    }
    
    if (fichier) {
      formData.append('fichier', fichier);
    }
    
    const response = await fetch(`${API_BASE_URL}/posts`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      body: formData
    });
    
    if (!response.ok) {
      throw new Error(`Erreur ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Erreur lors de la création de la publication:', error);
    throw error;
  }
};
```

---

## 4. Composant React Exemple (StudentDashboard.jsx)

```javascript
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  getPublications, 
  getCommentsByPublication, 
  createComment, 
  deleteComment 
} from '../services/apiService';
import '../styles/Dashboard.css';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [commentsByPost, setCommentsByPost] = useState({});
  const [newCommentByPost, setNewCommentByPost] = useState({});
  const [loadingComments, setLoadingComments] = useState({});
  const [error, setError] = useState(null);

  // Charger les publications au montage
  useEffect(() => {
    fetchPosts();
  }, []);

  // Charger les posts
  const fetchPosts = async () => {
    try {
      const data = await getPublications();
      setPosts(data);
      setError(null);
    } catch (err) {
      setError('Erreur lors du chargement des publications');
      console.error(err);
    }
  };

  // Charger les commentaires d'une publication
  const fetchComments = async (postId) => {
    setLoadingComments(prev => ({ ...prev, [postId]: true }));
    try {
      const comments = await getCommentsByPublication(postId);
      setCommentsByPost(prev => ({
        ...prev,
        [postId]: comments
      }));
    } catch (err) {
      console.error(`Erreur lors du chargement des commentaires pour ${postId}:`, err);
    } finally {
      setLoadingComments(prev => ({ ...prev, [postId]: false }));
    }
  };

  // Ajouter un commentaire
  const handleAddComment = async (postId) => {
    const content = newCommentByPost[postId];
    
    if (!content || content.trim() === '') {
      setError('Le commentaire ne peut pas être vide');
      return;
    }

    try {
      const newComment = await createComment(postId, content);
      
      // Mettre à jour la liste des commentaires
      setCommentsByPost(prev => ({
        ...prev,
        [postId]: [...(prev[postId] || []), newComment]
      }));
      
      // Réinitialiser le champ de saisie
      setNewCommentByPost(prev => ({
        ...prev,
        [postId]: ''
      }));
      
      setError(null);
    } catch (err) {
      setError('Erreur lors de la création du commentaire');
      console.error(err);
    }
  };

  // Supprimer un commentaire
  const handleDeleteComment = async (postId, commentId) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer ce commentaire ?')) {
      return;
    }

    try {
      await deleteComment(postId, commentId);
      
      // Mettre à jour la liste des commentaires
      setCommentsByPost(prev => ({
        ...prev,
        [postId]: prev[postId].filter(c => c.id !== commentId)
      }));
      
      setError(null);
    } catch (err) {
      setError('Erreur lors de la suppression du commentaire');
      console.error(err);
    }
  };

  return (
    <div className="dashboard">
      <h2>Tableau de Bord Étudiant</h2>

      {error && <div className="error-message">{error}</div>}

      <div className="posts-container">
        {posts.map(post => (
          <div key={post.id} className="post-card">
            <div className="post-header">
              <div className="post-author">
                {post.auteurPrenom} {post.auteurNom}
              </div>
              <div className="post-date">
                {new Date(post.creeLe).toLocaleDateString('fr-FR')}
              </div>
            </div>

            <div className="post-content">
              <h3>{post.titre}</h3>
              <p className="post-text">{post.description}</p>
            </div>

            <div className="post-actions">
              <button 
                className="btn btn-sm"
                onClick={() => {
                  if (commentsByPost[post.id]) {
                    // Si les commentaires sont déjà chargés, les masquer
                    setCommentsByPost(prev => {
                      const newState = { ...prev };
                      delete newState[post.id];
                      return newState;
                    });
                  } else {
                    // Sinon, les charger
                    fetchComments(post.id);
                  }
                }}
              >
                {commentsByPost[post.id] ? 'Masquer' : 'Afficher'} commentaires
              </button>
            </div>

            {/* Section des commentaires */}
            {commentsByPost[post.id] && (
              <>
                <div className="post-comments">
                  {loadingComments[post.id] ? (
                    <p className="loading">Chargement des commentaires...</p>
                  ) : commentsByPost[post.id].length === 0 ? (
                    <p className="empty-message">Aucun commentaire pour le moment</p>
                  ) : (
                    commentsByPost[post.id].map(comment => (
                      <div key={comment.id} className="comment-item">
                        <div className="comment-header">
                          <strong>
                            {comment.auteurPrenom} {comment.auteurNom}
                          </strong>
                          {comment.auteurId === user?.id && (
                            <button
                              className="btn-delete-comment"
                              onClick={() => handleDeleteComment(post.id, comment.id)}
                              title="Supprimer ce commentaire"
                            >
                              ✕
                            </button>
                          )}
                        </div>
                        <p>{comment.contenu}</p>
                        <small className="comment-date">
                          {new Date(comment.ecritLe).toLocaleDateString('fr-FR', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </small>
                      </div>
                    ))
                  )}
                </div>

                {/* Formulaire d'ajout de commentaire */}
                <div className="comment-form">
                  <input
                    type="text"
                    placeholder="Ajouter un commentaire..."
                    value={newCommentByPost[post.id] || ''}
                    onChange={(e) => setNewCommentByPost(prev => ({
                      ...prev,
                      [post.id]: e.target.value
                    }))}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        handleAddComment(post.id);
                      }
                    }}
                  />
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => handleAddComment(post.id)}
                  >
                    Envoyer
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentDashboard;
```

---

## 5. Appels API avec Axios (alternative à Fetch)

```javascript
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL
});

// Interceptor pour ajouter le JWT automatiquement
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ============ COMMENTAIRES API ============

export const getCommentsByPublicationAxios = (publicationId) => {
  return apiClient.get(`/publications/${publicationId}/commentaires`);
};

export const createCommentAxios = (publicationId, contenu) => {
  return apiClient.post(`/publications/${publicationId}/commentaires`, { contenu });
};

export const deleteCommentAxios = (publicationId, commentaireId) => {
  return apiClient.delete(
    `/publications/${publicationId}/commentaires/${commentaireId}`
  );
};

// Utilisation:
// getCommentsByPublicationAxios('550e8400-e29b-41d4-a716-446655440002')
//   .then(res => console.log(res.data))
//   .catch(err => console.error(err));
```

---

## 6. Configuration Spring Security (SecurityConfig.java)

```java
// Les endpoints suivants sont maintenant sécurisés et accessibles aux utilisateurs authentifiés :

// ✅ POST   /api/publications/{publicationId}/commentaires
// ✅ GET    /api/publications/{publicationId}/commentaires  
// ✅ DELETE /api/publications/{publicationId}/commentaires/{commentaireId}

// Les endpoints de rétrocompatibilité fonctionnent aussi :
// ✅ POST   /api/posts/{postId}/comments
// ✅ GET    /api/posts/{postId}/comments
// ✅ DELETE /api/posts/{postId}/comments/{commentId}
```

---

## 7. Déroulement complet d'un test

```javascript
// 1. L'utilisateur s'authentifie et reçoit un JWT
const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...';
localStorage.setItem('token', token);

// 2. Récupérer une publication (par exemple avec l'ID: 550e8400-e29b-41d4-a716-446655440002)
const publications = await getPublications();
const postId = publications[0].id;

// 3. Charger les commentaires existants
const comments = await getCommentsByPublication(postId);
console.log('Commentaires existants:', comments);

// 4. Ajouter un nouveau commentaire
const newComment = await createComment(postId, 'Ceci est mon premier commentaire !');
console.log('Commentaire créé:', newComment);

// 5. Supprimer un commentaire
await deleteComment(postId, newComment.id);
console.log('Commentaire supprimé');
```

---

## 8. Structure CSS pour les commentaires (Dashboard.css)

```css
.comment-item {
    padding: var(--spacing-3);
    background: white;
    border-radius: var(--radius-lg);
    margin-bottom: var(--spacing-2);
    border-left: 3px solid var(--primary-400);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.comment-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: var(--spacing-2);
}

.comment-item strong {
    color: var(--secondary-800);
    font-size: var(--font-size-sm);
}

.comment-item p {
    color: var(--secondary-700);
    margin: var(--spacing-2) 0 var(--spacing-1) 0;
    line-height: var(--line-height-relaxed);
}

.comment-date {
    color: var(--secondary-500);
    font-size: var(--font-size-xs);
}

.btn-delete-comment {
    background: transparent;
    border: none;
    color: var(--error-500);
    cursor: pointer;
    padding: var(--spacing-1);
    font-size: var(--font-size-lg);
}

.btn-delete-comment:hover {
    color: var(--error-700);
}

.comment-form {
    padding: var(--spacing-3);
    background: var(--secondary-50);
    border-top: 1px solid var(--secondary-200);
    display: flex;
    gap: var(--spacing-2);
}

.comment-form input {
    flex: 1;
    padding: var(--spacing-2) var(--spacing-3);
    border: 1px solid var(--secondary-200);
    border-radius: var(--radius-md);
    font-size: var(--font-size-sm);
    font-family: var(--font-family-primary);
}

.comment-form input:focus {
    outline: none;
    border-color: var(--primary-400);
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1);
}
```

---

## Résumé des corrections appliquées ✅

1. **Résolu le conflit de mapping** : Suppression des méthodes de commentaires du PostController
2. **Unique source de vérité** : CommentaireController gère tous les endpoints de commentaires
3. **DTOs implémentés** : CommentaireDTO évite les LazyInitializationException
4. **JWT intégré** : Tous les endpoints sont sécurisés avec `@AuthenticationPrincipal`
5. **Frontend prêt** : Exemples complets avec fetch et axios
6. **Rétrocompatibilité** : Les anciens endpoints `/api/posts/{id}/comments` fonctionnent encore

**L'application devrait maintenant démarrer sans erreurs et les commentaires fonctionner correctement !** 🎉

import { createContext, useState, useEffect, useCallback, useContext } from 'react'
import { authAPI, utilisateurAPI } from '../services/apiService'

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [token, setToken] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    // Check if user is already logged in on mount
    useEffect(() => {
        const storedToken = localStorage.getItem('authToken')
        if (storedToken) {
            setToken(storedToken)
            // Try to fetch user profile
            fetchUserProfile()
        } else {
            setLoading(false)
        }
    }, [])

    const fetchUserProfile = useCallback(async () => {
        try {
            const profile = await utilisateurAPI.getMonProfil()
            setUser(profile)
        } catch (err) {
            console.error('Failed to fetch profile:', err)
            localStorage.removeItem('authToken')
            setToken(null)
        } finally {
            setLoading(false)
        }
    }, [])

    const login = async (email, password) => {
        setLoading(true)
        setError(null)
        try {
            const response = await authAPI.login(email, password)
            if (response.token) {
                localStorage.setItem('authToken', response.token)
                setToken(response.token)
                const profile = await utilisateurAPI.getMonProfil()
                setUser(profile)
                return { success: true }
            } else {
                throw new Error(response.message || 'Login failed')
            }
        } catch (err) {
            const errorMsg = err.message || 'Login failed'
            setError(errorMsg)
            return { success: false, error: errorMsg }
        } finally {
            setLoading(false)
        }
    }

    const register = async (nom, prenom, email, password, role) => {
    setLoading(true)
    setError(null)
    try {
        const response = await authAPI.register(nom, prenom, email, password, role)
        // Pas de token — compte en attente d'approbation
        if (response.token === null || response.token === undefined) {
            return { 
                success: true, 
                pending: true,
                message: 'Votre compte a été créé et est en attente d\'approbation par l\'administrateur.'
            }
        }
        // Si token présent (cas futur)
        localStorage.setItem('authToken', response.token)
        setToken(response.token)
        const profile = await utilisateurAPI.getMonProfil()
        setUser(profile)
        return { success: true }
    } catch (err) {
        const errorMsg = err.message || 'Registration failed'
        setError(errorMsg)
        return { success: false, error: errorMsg }
    } finally {
        setLoading(false)
    }
}

    const logout = () => {
        localStorage.removeItem('authToken')
        setToken(null)
        setUser(null)
        setError(null)
    }

    const isAuthenticated = !!token && !!user
    const userRole = user?.role

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                loading,
                error,
                login,
                register,
                logout,
                isAuthenticated,
                userRole,
                setError,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider')
    }
    return context
}

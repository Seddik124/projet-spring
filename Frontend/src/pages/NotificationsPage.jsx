import { useState, useEffect } from 'react'
import { notificationAPI } from '../services/apiService'
import '../styles/Pages.css'

export default function NotificationsPage() {
    const [notifications, setNotifications] = useState([])
    const [filter, setFilter] = useState('all')
    const [error, setError] = useState(null)

    useEffect(() => {
        const loadNotifications = async () => {
            try {
                const data = await notificationAPI.getNotifications()
                setNotifications(data)
            } catch (err) {
                setError('Failed to load notifications: ' + err.message)
            }
        }
        loadNotifications()
    }, [])

    const markAsRead = async (id) => {
        try {
            await notificationAPI.markAsRead(id)
            setNotifications(prev => prev.map(notif => notif.id === id ? { ...notif, estLu: true } : notif))
        } catch (err) {
            setError('Failed to mark as read: ' + err.message)
        }
    }

    const deleteNotification = (id) => {
        setNotifications(prev => prev.filter(notif => notif.id !== id))
    }

    const markAllAsRead = async () => {
        try {
            await Promise.all(notifications.filter(n => !n.estLu).map(n => notificationAPI.markAsRead(n.id)))
            setNotifications(prev => prev.map(notif => ({ ...notif, estLu: true })))
        } catch (err) {
            setError('Failed to mark all as read: ' + err.message)
        }
    }

    const filteredNotifications = notifications.filter(notif => {
        if (filter === 'unread') return !notif.estLu
        return true
    })

    const unreadCount = notifications.filter(n => !n.estLu).length

    const getNotificationIcon = (type) => {
        const icons = {
            assignment: '📝',
            grade: '⭐',
            course: '📚',
            message: '💬',
            default: '🔔',
        }
        return icons[type] || icons.default
    }

    const getNotificationColor = (type) => {
        const colors = {
            assignment: 'assignment',
            grade: 'grade',
            course: 'course',
            message: 'message',
            default: 'default',
        }
        return colors[type] || colors.default
    }

    const formatTime = (date) => {
        const parsedDate = new Date(date)
        const now = new Date()
        const diff = now - parsedDate
        const minutes = Math.floor(diff / 60000)
        const hours = Math.floor(diff / 3600000)
        const days = Math.floor(diff / 86400000)

        if (minutes < 1) return 'Just now'
        if (minutes < 60) return `${minutes}m ago`
        if (hours < 24) return `${hours}h ago`
        if (days < 7) return `${days}d ago`
        return parsedDate.toLocaleDateString()
    }

    return (
        <div className="page-container">
            <h2>Notifications</h2>
            {error && <div className="error-message">{error}</div>}

            <div className="notifications-header">
                <div className="notifications-info">
                    <span className="unread-badge">{unreadCount} new</span>
                </div>
                <div className="notifications-controls">
                    <button
                        className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                        onClick={() => setFilter('all')}
                    >
                        All
                    </button>
                    <button
                        className={`filter-btn ${filter === 'unread' ? 'active' : ''}`}
                        onClick={() => setFilter('unread')}
                    >
                        Unread
                    </button>
                    {unreadCount > 0 && (
                        <button className="btn btn-sm" onClick={markAllAsRead}>
                            Mark all as read
                        </button>
                    )}
                </div>
            </div>

            <div className="notifications-list">
                {filteredNotifications.length > 0 ? (
                    filteredNotifications.map(notification => (
                        <div
                            key={notification.id}
                            className={`notification-item ${notification.estLu ? 'read' : 'unread'} ${getNotificationColor(notification.type)}`}
                        >
                            <div className="notification-icon">
                                {getNotificationIcon(notification.type)}
                            </div>
                            <div className="notification-content">
                                <p className="notification-message">{notification.message}</p>
                                <p className="notification-time">{formatTime(notification.envoyeLe)}</p>
                            </div>
                            <div className="notification-actions">
                                {!notification.estLu && (
                                    <button
                                        className="action-btn"
                                        onClick={() => markAsRead(notification.id)}
                                        title="Mark as read"
                                    >
                                        ✓
                                    </button>
                                )}
                                <button
                                    className="action-btn delete"
                                    onClick={() => deleteNotification(notification.id)}
                                    title="Delete"
                                >
                                    ✕
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="empty-state">
                        {filter === 'unread'
                            ? 'No unread notifications'
                            : 'No notifications yet'}
                    </p>
                )}
            </div>
        </div>
    )
}

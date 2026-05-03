# Frontend Dashboard System - Implementation Guide

## Overview
A complete dashboard system has been built for your Spring Backend educational platform. The frontend now includes role-based dashboards for Students, Teachers, and Admins with comprehensive UI components.

## New Files Created

### Services & Context
- **`src/services/apiService.js`** - Centralized API calls for all backend endpoints (Auth, Utilisateurs, Cours, Devoirs)
- **`src/context/AuthContext.jsx`** - Authentication state management with JWT token handling

### Components
- **`src/components/Layout.jsx`** - Main layout with navigation sidebar and header

### Pages (Dashboards)
- **`src/pages/StudentDashboard.jsx`** - Student dashboard with enrolled courses and upcoming assignments
- **`src/pages/TeacherDashboard.jsx`** - Teacher dashboard with course management and homework creation
- **`src/pages/AdminDashboard.jsx`** - Admin dashboard with user management and course overview
- **`src/pages/ProfilePage.jsx`** - User profile editing page
- **`src/pages/CoursesPage.jsx`** - Course listing and enrollment management
- **`src/pages/NotificationsPage.jsx`** - Notification center (with demo notifications)

### Styles
- **`src/styles/Layout.css`** - Sidebar and header styling
- **`src/styles/Dashboard.css`** - Dashboard components and card styling
- **`src/styles/Pages.css`** - Page-specific styling

### Updated Files
- **`src/App.jsx`** - Updated to use AuthProvider and render appropriate dashboards
- **`src/pages/Login.jsx`** - Updated to use AuthContext
- **`src/pages/Register.jsx`** - Updated to use AuthContext
- **`src/App.css`** - Added error/success message styling and loading state

## Features

### Authentication
- Login and Register with JWT token management
- Automatic token storage in localStorage
- Auto-login on page refresh if token exists
- Role-based access control (ETUDIANT, PROFESSEUR, ADMIN)

### Student Dashboard
- View enrolled courses with teacher info
- Join new courses with access codes
- View upcoming assignments with due dates
- Summary cards showing course count and pending assignments

### Teacher Dashboard
- Create and manage courses with unique access codes
- Create and manage homework assignments
- View course and assignment statistics
- Delete courses and assignments

### Admin Dashboard
- View system overview with user and course statistics
- Manage all users (view, deactivate)
- Filter users by role (students, teachers)
- View all courses and their teachers
- Tabbed interface for different management sections

### Additional Features
- **Profile Management** - Edit name, email, password
- **Courses Page** - Browse and search available courses
- **Notifications** - Demo notification system with filtering
- **Responsive Design** - Mobile-friendly layouts
- **Error Handling** - User-friendly error messages

## API Integration

The system integrates with all backend endpoints:

```
Authentication:
POST   /api/auth/login
POST   /api/auth/register

Users:
GET    /api/utilisateurs/moi
PUT    /api/utilisateurs/moi
GET    /api/utilisateurs
GET    /api/utilisateurs/{id}
GET    /api/utilisateurs/etudiants
GET    /api/utilisateurs/professeurs
DELETE /api/utilisateurs/{id}

Courses:
POST   /api/cours
GET    /api/cours
GET    /api/cours/{id}
GET    /api/cours/mes-cours
GET    /api/cours/mes-inscriptions
POST   /api/cours/rejoindre
DELETE /api/cours/{id}

Assignments:
POST   /api/devoirs
GET    /api/devoirs
GET    /api/devoirs/{id}
DELETE /api/devoirs/{id}
```

## Running the Application

1. **Install dependencies**:
   ```bash
   cd Frontend
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Backend must be running** on `http://localhost:8082`

4. **Test users**:
   - Register new users with roles: ETUDIANT, PROFESSEUR, or ADMIN
   - Use different roles to test different dashboard experiences

## Directory Structure

```
Frontend/
├── src/
│   ├── services/
│   │   └── apiService.js
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── components/
│   │   └── Layout.jsx
│   ├── pages/
│   │   ├── StudentDashboard.jsx
│   │   ├── TeacherDashboard.jsx
│   │   ├── AdminDashboard.jsx
│   │   ├── ProfilePage.jsx
│   │   ├── CoursesPage.jsx
│   │   ├── NotificationsPage.jsx
│   │   ├── Login.jsx (updated)
│   │   └── Register.jsx (updated)
│   ├── styles/
│   │   ├── Layout.css
│   │   ├── Dashboard.css
│   │   └── Pages.css
│   ├── App.jsx (updated)
│   ├── App.css (updated)
│   └── main.jsx
├── package.json
├── vite.config.js
└── index.html
```

## Key Design Decisions

1. **Centralized API Service** - All API calls go through `apiService.js` for consistency and easy updates
2. **Context API for Auth** - Uses React Context instead of Redux for simpler state management
3. **Role-Based Rendering** - Layout and navigation adapt based on user role
4. **Responsive Grid Layouts** - Uses CSS Grid for flexible, mobile-friendly layouts
5. **Token in localStorage** - JWT tokens stored in localStorage for persistence
6. **Error Handling** - API errors propagated to UI with user-friendly messages

## Next Steps (Optional Enhancements)

1. Add course details page with list of enrolled students
2. Add assignment submission form for students
3. Add grade submission form for teachers
4. Implement real notification system (currently demo)
5. Add dark mode toggle
6. Add progress tracking for assignments
7. Add messaging/chat feature
8. Add file upload for assignments
9. Add export functionality for grades
10. Add analytics charts for teachers

## Notes

- The backend is not modified - all functionality uses existing endpoints
- Demo notifications are hardcoded (connect to real API if backend supports it)
- File upload is not implemented (would need multipart form data support)
- The system is fully responsive and works on mobile devices
- All API calls use JWT authentication headers automatically

## Troubleshooting

**"Cannot find module" errors:**
- Make sure all imports use correct relative paths
- Verify files are in the correct directories

**API errors (401/403):**
- Ensure JWT token is stored in localStorage after login
- Check backend is running on port 8082
- Verify CORS settings on backend

**Page not updating after action:**
- Check console for API errors
- Verify data is returned from backend
- Check network tab in browser dev tools

---

**Built with React + Vite**
**Communicates with Spring Boot Backend on port 8082**

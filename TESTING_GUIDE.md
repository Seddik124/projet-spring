# Quick Testing Guide - Social Posts & Materials System

## ✅ What Was Fixed

### 1. Social Posts System
- **Create Posts:** Users can now create posts with text and file attachments
- **Likes System:** Toggle like/unlike with real-time count updates
- **Comments System:** Full CRUD operations for post comments
- **File Upload:** Images and documents upload correctly with proper URLs

### 2. Materials System
- **Course Materials:** Upload files to courses (integrated with post system)
- **File Storage:** Files stored locally with unique names
- **File URLs:** Properly generated and accessible via `/files/` endpoint

### 3. Security
- **JWT Authentication:** All endpoints require valid token
- **Authorization:** Only authors can delete their posts/comments
- **File Upload Limits:** 100MB max per file

---

## 🧪 Testing Steps

### Step 1: Start Backend
```bash
cd Backend
mvn spring-boot:run
# Should start on http://localhost:8082
```

### Step 2: Start Frontend
```bash
cd Frontend
npm run dev
# Should start on http://localhost:5173 (check terminal for actual port)
```

### Step 3: Test Social Posts

**Create a Post:**
1. Login as Student or Teacher
2. Go to "Social Feed" tab
3. Fill in "Share Something" form:
   - Title: "My First Post"
   - Description: "This is a test post"
   - (Optional) Upload an image or file
4. Click "Post"
5. ✅ Post should appear immediately with your name and timestamp

**Test Like System:**
1. Find a post
2. Click "Like" button
3. ✅ Like count should increase
4. Click "Like" again
5. ✅ Like should be removed and count decreases
6. Refresh page
7. ✅ Like state should persist

**Test Comments:**
1. Find a post
2. Click "Comments" button
3. ✅ Existing comments appear (if any)
4. Type a comment in "Write a comment..." field
5. Click "Post Comment"
6. ✅ Your comment appears immediately
7. Comments should show author name and content

### Step 4: Test Materials Upload (Teachers Only)

**Upload Material:**
1. Login as Teacher
2. Go to "Social Feed" tab (or Materials tab if available)
3. Find "Upload Material" section
4. Fill form:
   - Title: "Course Material"
   - Description: "Lecture notes"
   - Course: Select a course
   - File: Choose a PDF or document
5. Click "Upload"
6. ✅ Material uploaded successfully

**Access Material:**
1. Go to course page
2. ✅ Material should appear in materials list
3. Click on material
4. ✅ File downloads or opens correctly

### Step 5: Verify API Endpoints

**Using curl or Postman, test these endpoints:**

```bash
# Get all posts
GET http://localhost:8082/api/posts
Header: Authorization: Bearer {your_jwt_token}

# Create post
POST http://localhost:8082/api/posts
Content-Type: multipart/form-data
Body:
  - titre: "Test Post"
  - description: "Test"
  - fichier: (file upload)

# Get comments for post
GET http://localhost:8082/api/posts/{postId}/comments
Header: Authorization: Bearer {your_jwt_token}

# Create comment
POST http://localhost:8082/api/posts/{postId}/comments
Header: Authorization: Bearer {your_jwt_token}
Body: {"contenu": "Nice post!"}

# Toggle like
POST http://localhost:8082/api/posts/{postId}/like
Header: Authorization: Bearer {your_jwt_token}

# Upload material
POST http://localhost:8082/api/cours/{courseId}/materials
Header: Authorization: Bearer {your_jwt_token}
Content-Type: multipart/form-data
Body:
  - titre: "Material Title"
  - fichier: (file upload)
```

---

## 🔍 Troubleshooting

### Posts not showing
- **Check:** Are you on the "Social Feed" tab?
- **Check:** Refresh the page
- **Check:** Are there any error messages in browser console?

### File upload fails
- **Check:** File size < 100MB?
- **Check:** Browser console for error details
- **Check:** Backend running on http://localhost:8082?

### Comments not appearing
- **Check:** Clicked "Comments" button to fetch them?
- **Check:** Comment text not empty?
- **Check:** Are you logged in?

### Likes not working
- **Check:** Like button responsive?
- **Check:** JWT token valid (should auto-refresh)?
- **Check:** Network tab shows successful POST request?

### Authorization errors (403)
- **Check:** Are you the author of the comment/post?
- **Check:** JWT token includes proper user ID?

---

## 📊 Data Verification

### Check Database
```sql
-- View all posts
SELECT * FROM publication ORDER BY publie_le DESC;

-- View comments
SELECT * FROM commentaire;

-- View likes
SELECT * FROM publication_like;
```

### Check File Storage
```bash
# List uploaded files
ls -la Backend/uploads/posts/
ls -la Backend/uploads/materials/
```

---

## 🎯 Expected Behavior

### Post Creation Flow
1. User fills form → 2. FormData created → 3. POST /api/posts → 4. File saved → 5. Publication record created → 6. Response with file URL → 7. UI displays post

### Comment Flow
1. User clicks "Comments" → 2. GET /api/posts/{id}/comments → 3. Comments displayed → 4. User types comment → 5. POST /api/posts/{id}/comments → 6. New comment appears in list

### Like Flow
1. User clicks "Like" → 2. POST /api/posts/{id}/like → 3. Toggle like status → 4. Response with new count → 5. UI updates count

### Material Upload Flow
1. Teacher selects file → 2. FormData created → 3. POST /api/cours/{id}/materials → 4. File saved → 5. Material associated with course → 6. Material appears in course

---

## ✨ Features Checklist

- [x] Create posts with text and files
- [x] Display posts with author and date
- [x] Upload and serve files
- [x] Like/unlike posts
- [x] See like count
- [x] Create comments
- [x] View comments
- [x] Delete comments
- [x] Upload course materials
- [x] JWT authentication
- [x] Authorization checks

---

## 📝 Notes

- **File URLs:** Images show inline, other files offer download
- **Timestamps:** UTC/server timezone
- **Auth:** JWT stored in localStorage, auto-sent in all requests
- **Errors:** Check browser console and backend logs
- **CORS:** Enabled for development (restrict in production)


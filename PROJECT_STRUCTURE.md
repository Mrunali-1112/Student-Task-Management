# Student Task Manager - Project Files Summary

## 📂 Complete Project Structure

```
StudentTaskManager/
│
├── README.md (Project documentation)
│
├── backend/
│   ├── app.py (Main Flask application)
│   ├── models.py (Database models)
│   ├── requirements.txt (Python dependencies)
│   │
│   └── Database: ../database/tasks.db (auto-created)
│
├── frontend/
│   ├── index.html (HTML structure with new fields)
│   ├── script.js (JavaScript with database integration)
│   ├── style.css (Animations and responsive design)
│   │
│   └── Served by: Flask from app.py
│
└── database/
    └── tasks.db (SQLite database - auto-created on first run)
```

## 📋 File Descriptions

### Backend Files

#### 1. **app.py** - Flask Application
- Entry point for the web server
- Database initialization and setup
- All API endpoints (GET, POST, PUT, DELETE)
- Static file serving
- Error handling

#### 2. **models.py** - Database Models
- Task model with all fields:
  - id, title, description, subject
  - dueDate, priority, status
  - notes, completed
  - createdAt, updatedAt
- to_dict() method for JSON serialization

#### 3. **requirements.txt** - Dependencies
- Flask 3.1.3
- Flask-SQLAlchemy 3.1.1

### Frontend Files

#### 1. **index.html** - HTML Structure
New fields added:
- Subject input field
- Notes textarea
- Status dropdown
- Enhanced form layout

#### 2. **script.js** - JavaScript Logic
New features:
- Fetch all tasks from database
- Create tasks with subject and notes
- Update task status via dropdown
- Delete tasks with confirmation
- Search by subject and notes
- Filter by status (pending, in_progress, completed)
- Status badge display

#### 3. **style.css** - Styling & Animations
New styles:
- Task subject display
- Notes field styling
- Status badges
- Status select dropdown
- Task card status colors
- Smooth animations and transitions
- Responsive design for mobile

### Database Files

#### **tasks.db** (Auto-created)
- SQLite database
- Single table: tasks
- Auto-created on first Flask run
- Stores all task data persistently

## 🔄 Data Flow

```
User Input (Frontend)
    ↓
JavaScript Form Handler
    ↓
Fetch API Call
    ↓
Flask Backend (app.py)
    ↓
SQLAlchemy ORM
    ↓
SQLite Database
    ↓
Response JSON
    ↓
Frontend Update/Render
```

## 🚀 Setup & Run Instructions

### Step 1: Install Dependencies
```powershell
cd "C:\Users\Mrunali\OneDrive\Desktop\StudentTaskManager\backend"
python -m pip install -r requirements.txt
```

### Step 2: Start Server
```powershell
python app.py
```

### Step 3: Open Browser
```
http://127.0.0.1:5000
```

## ✨ Features by Component

### Backend Features
- ✅ SQLite database persistence
- ✅ RESTful API endpoints
- ✅ Task CRUD operations
- ✅ Status tracking (pending, in_progress, completed)
- ✅ Subject organization
- ✅ Timestamp tracking

### Frontend Features
- ✅ Beautiful UI with animations
- ✅ Real-time task updates
- ✅ Search functionality
- ✅ Status filtering
- ✅ Live statistics
- ✅ Responsive design
- ✅ Status dropdown selector
- ✅ Delete confirmation

### Database Features
- ✅ Persistent storage
- ✅ Auto-increment IDs
- ✅ Timestamp tracking
- ✅ Boolean completed flag
- ✅ Text fields for long content

## 📡 API Endpoints

All endpoints return JSON responses:

```
GET    /              → Serves index.html
GET    /tasks         → List all tasks
GET    /tasks/<id>    → Get single task
POST   /tasks         → Create task
PUT    /tasks/<id>    → Update task
DELETE /tasks/<id>    → Delete task
GET    /subjects      → Get all subjects
```

## 🎯 Key Technologies

| Component | Technology |
|-----------|-----------|
| Backend Framework | Flask 3.1.3 |
| ORM | SQLAlchemy 2.0.51 |
| Database | SQLite 3 |
| Frontend | HTML5, CSS3, JavaScript (Vanilla) |
| Server | Flask Development Server |

## 📝 Configuration

### app.py Configuration Options
```python
# Debug mode
app.run(debug=True)  # Set to False for production

# Change port
app.run(debug=True, port=5001)

# Database path
SQLALCHEMY_DATABASE_URI = 'sqlite:///path/to/tasks.db'
```

## 🔐 Security Notes

- No authentication implemented (add for production)
- No input validation (add for production)
- Debug mode enabled (disable for production)
- CORS not configured (configure if needed)

## 📊 Database Schema

```sql
CREATE TABLE tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    subject VARCHAR(100),
    dueDate VARCHAR(10),
    priority VARCHAR(20),
    status VARCHAR(20),
    notes TEXT,
    completed BOOLEAN,
    createdAt DATETIME,
    updatedAt DATETIME
);
```

## 🎨 Color Scheme

- Primary: #4f46e5 (Indigo)
- Danger: #ef4444 (Red)
- Success: #10b981 (Green)
- Background: #f3f7ff (Light Blue)
- Surface: #ffffff (White)

## 📱 Responsive Breakpoints

- Desktop: 900px and above
- Tablet: 640px to 900px
- Mobile: Below 640px

## ⚙️ Performance Tips

- Database indexed on id (primary key)
- Tasks sorted by createdAt (newest first)
- Pagination can be added for large datasets
- Consider caching for frequently accessed data

## 🐛 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| pip not found | Use `python -m pip` |
| Port in use | Change port in app.py |
| Database locked | Delete tasks.db and restart |
| Module not found | Run `pip install -r requirements.txt` |

## 📚 Learning Resources

- Flask Documentation: https://flask.palletsprojects.com/
- SQLAlchemy Docs: https://docs.sqlalchemy.org/
- JavaScript Fetch API: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API

## 🎓 What's Included

✅ Full-stack web application
✅ Database integration
✅ Responsive design
✅ Smooth animations
✅ Search and filter
✅ Status tracking
✅ Priority management
✅ Subject organization
✅ Notes/reminders
✅ Error handling

## 🚀 Next Steps

1. ✅ Installation complete
2. ✅ Database configured
3. ✅ Backend ready
4. ✅ Frontend ready
5. → Start using the app!

---

**Version:** 1.0.0
**Last Updated:** 2026-07-17
**Status:** Ready for use

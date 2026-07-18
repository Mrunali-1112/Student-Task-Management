# Student Task Manager

A full-stack web application for students to manage tasks, assignments, and study goals with a beautiful, interactive interface.

## 📋 Features

### Core Features
- ✅ **Task Management** - Create, read, update, delete tasks
- 📚 **Subject Organization** - Organize tasks by subject (Math, English, etc.)
- 📅 **Due Date Tracking** - Set and track task deadlines
- 🎯 **Priority Levels** - Mark tasks as Low, Medium, or High priority
- 📝 **Task Notes** - Add reminders and notes to tasks
- 🔄 **Status Tracking** - Track task status (Pending, In Progress, Completed)

### UI/UX Features
- 🎨 **Smooth Animations** - Fade-in, slide-in, and scale animations
- 🔍 **Search Functionality** - Search tasks by title, subject, or notes
- 📊 **Status Filtering** - Filter tasks by status or completion
- 📈 **Live Statistics** - Real-time task count and progress tracking
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- 🌈 **Beautiful Color Scheme** - Professional blue and purple theme

### Database Features
- 💾 **Persistent Storage** - SQLite database for data persistence
- ⏰ **Timestamps** - Track when tasks were created and updated
- 🔐 **Data Integrity** - Proper foreign keys and constraints

## 🗂️ Project Structure

```
StudentTaskManager/
├── backend/
│   ├── app.py              # Flask application
│   ├── models.py           # SQLAlchemy database models
│   ├── requirements.txt     # Python dependencies
│   └── ../database/
│       └── tasks.db        # SQLite database (auto-created)
├── frontend/
│   ├── index.html          # Main HTML page
│   ├── script.js           # JavaScript logic
│   ├── style.css           # CSS styling and animations
│   └── (served by Flask)
├── database/               # Database folder
│   └── tasks.db            # SQLite database (auto-created)
└── README.md               # This file
```

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- pip (Python package manager)

### Installation

1. **Navigate to backend folder:**
   ```powershell
   cd "C:\Users\Mrunali\OneDrive\Desktop\StudentTaskManager\backend"
   ```

2. **Install dependencies:**
   ```powershell
   python -m pip install -r requirements.txt
   ```

3. **Start the Flask server:**
   ```powershell
   python app.py
   ```

4. **Open in browser:**
   ```
   http://127.0.0.1:5000
   ```

### One-click startup (Windows)
If you are on Windows, you can also run the included helper script from the project root:
```powershell
run.bat
```
This will create the virtual environment if needed, install dependencies, and start the server.

## 🎯 How to Use

### Adding a Task
1. Fill in the task form on the left:
   - Task title (required)
   - Subject (e.g., Mathematics, English)
   - Description (optional)
   - Notes/Reminders (optional)
   - Due date (required)
   - Priority (Low, Medium, High)
   - Status (Pending, In Progress, Completed)
2. Click "Add task" button

### Managing Tasks
- **Search:** Use the search box to find tasks by title, subject, or notes
- **Filter:** Filter by status (All, Pending, In Progress, Completed)
- **Update Status:** Click the dropdown on any task to change its status
- **Delete:** Click the "Delete" button to remove a task (confirmation required)

### Viewing Statistics
- **Total Tasks:** Shows total number of tasks
- **Done:** Shows completed tasks
- **Pending:** Shows tasks still to do

## 📦 Dependencies

### Backend
- **Flask** 3.1.3 - Web framework
- **Flask-SQLAlchemy** 3.1.1 - Database ORM
- **SQLAlchemy** 2.0.51 - Database toolkit

### Frontend
- HTML5 - Structure
- CSS3 - Styling with animations
- JavaScript (Vanilla) - Interactivity

## 🗄️ Database Schema

### Tasks Table
```
- id (INTEGER, PRIMARY KEY)
- title (STRING, NOT NULL)
- description (TEXT)
- subject (STRING)
- dueDate (STRING)
- priority (STRING) - "Low", "Medium", "High"
- status (STRING) - "pending", "in_progress", "completed"
- notes (TEXT)
- completed (BOOLEAN)
- createdAt (DATETIME)
- updatedAt (DATETIME)
```

## 🔌 API Endpoints

### Tasks API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/tasks` | Get all tasks |
| GET | `/tasks/<id>` | Get single task |
| POST | `/tasks` | Create new task |
| PUT | `/tasks/<id>` | Update task |
| DELETE | `/tasks/<id>` | Delete task |
| GET | `/subjects` | Get all subjects |

### Example Request (Create Task)
```json
POST /tasks
{
  "title": "Complete Math homework",
  "subject": "Mathematics",
  "description": "Chapter 5 exercises",
  "notes": "Show all working",
  "dueDate": "2026-07-25",
  "priority": "High",
  "status": "pending"
}
```

## 🎨 Animations & Effects

- **Fade In Up** - Elements fade in and slide up on page load
- **Slide In Left** - Form and toolbar slide in from left
- **Scale In** - Statistics cards scale up on load
- **Hover Effects** - Cards lift up on hover with shadow
- **Button Animations** - Buttons scale and glow on hover
- **Focus Effects** - Input fields get accent color glow on focus

## 📱 Responsive Design

- **Desktop (900px+)** - Two-column layout
- **Tablet (640px - 900px)** - Single column layout
- **Mobile (<640px)** - Optimized for small screens

## 🔧 Configuration

Edit `app.py` to modify:
- **Debug Mode:** `app.run(debug=True)` - Set to False for production
- **Port:** Change `5000` to any available port
- **Database Location:** Modify `SQLALCHEMY_DATABASE_URI` path

## 📝 Notes

- Tasks are stored in SQLite database at `../database/tasks.db`
- Database is automatically created on first run
- A sample task is added on initial setup
- All timestamps are in UTC
- Frontend runs directly from Flask static folder

## 🐛 Troubleshooting

### Flask not found
```powershell
python -m pip install Flask
```

### SQLAlchemy not found
```powershell
python -m pip install Flask-SQLAlchemy
```

### Port already in use
Change port in `app.py`:
```python
app.run(debug=True, port=5001)
```

### Database errors
Delete `../database/tasks.db` and restart Flask to reset database.

## 🚀 Future Enhancements

- User authentication and login
- Multiple users with separate task lists
- Task categories and tags
- Recurring tasks
- Task reminders and notifications
- Export to PDF/CSV
- Dark mode
- Mobile app

## 📄 License

This project is open source and available for personal use.

## 👨‍💻 Author

Created for student task management - 2026

---

**Last Updated:** 2026-07-17

**Current Version:** 1.0.0

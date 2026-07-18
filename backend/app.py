from flask import Flask, jsonify, request, abort
from models import db, Task
import os

app = Flask(__name__, static_folder="../frontend", static_url_path="")

# Database configuration
basedir = os.path.abspath(os.path.dirname(__file__))
app.config['SQLALCHEMY_DATABASE_URI'] = f'sqlite:///{os.path.join(basedir, "../database/tasks.db")}'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)

# Create tables
with app.app_context():
    db.create_all()
    # Add sample task if database is empty
    if Task.query.count() == 0:
        sample_task = Task(
            title="Finish math homework",
            description="Complete chapter 5 exercises.",
            subject="Mathematics",
            dueDate="2026-07-20",
            priority="Medium",
            status="pending",
            notes="Remember to show all working"
        )
        db.session.add(sample_task)
        db.session.commit()

@app.route("/", methods=["GET"])
def home():
    return app.send_static_file("index.html")

@app.route("/tasks", methods=["GET"])
def get_tasks():
    tasks = Task.query.order_by(Task.createdAt.desc()).all()
    return jsonify([task.to_dict() for task in tasks])

@app.route("/tasks/<int:task_id>", methods=["GET"])
def get_task(task_id):
    task = Task.query.get(task_id)
    if task is None:
        abort(404, description="Task not found")
    return jsonify(task.to_dict())

@app.route("/tasks", methods=["POST"])
def create_task():
    data = request.get_json() or {}
    title = data.get("title")
    if not title:
        abort(400, description="Task title is required")

    task = Task(
        title=title,
        description=data.get("description", ""),
        subject=data.get("subject", "General"),
        dueDate=data.get("dueDate", ""),
        priority=data.get("priority", "Medium"),
        status=data.get("status", "pending"),
        notes=data.get("notes", ""),
        completed=data.get("completed", False),
    )
    db.session.add(task)
    db.session.commit()
    return jsonify(task.to_dict()), 201

@app.route("/tasks/<int:task_id>", methods=["PUT"])
def update_task(task_id):
    data = request.get_json() or {}
    task = Task.query.get(task_id)
    if task is None:
        abort(404, description="Task not found")

    task.title = data.get("title", task.title)
    task.description = data.get("description", task.description)
    task.subject = data.get("subject", task.subject)
    task.dueDate = data.get("dueDate", task.dueDate)
    task.priority = data.get("priority", task.priority)
    task.status = data.get("status", task.status)
    task.notes = data.get("notes", task.notes)
    task.completed = data.get("completed", task.completed)
    
    db.session.commit()
    return jsonify(task.to_dict())

@app.route("/tasks/<int:task_id>", methods=["DELETE"])
def delete_task(task_id):
    task = Task.query.get(task_id)
    if task is None:
        abort(404, description="Task not found")
    db.session.delete(task)
    db.session.commit()
    return jsonify({"message": "Task deleted"})

@app.route("/subjects", methods=["GET"])
def get_subjects():
    subjects = db.session.query(Task.subject).distinct().all()
    return jsonify([{"subject": s[0]} for s in subjects if s[0]])

@app.errorhandler(400)
def bad_request(error):
    return jsonify({"error": str(error.description)}), 400

@app.errorhandler(404)
def not_found(error):
    return jsonify({"error": str(error.description)}), 404

if __name__ == "__main__":
    app.run(debug=True)

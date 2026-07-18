const taskForm = document.getElementById("task-form");
const titleInput = document.getElementById("title");
const subjectInput = document.getElementById("subject");
const descriptionInput = document.getElementById("description");
const notesInput = document.getElementById("notes");
const dueDateInput = document.getElementById("due-date");
const priorityInput = document.getElementById("priority");
const statusInput = document.getElementById("status");
const taskList = document.getElementById("task-list");
const searchInput = document.getElementById("search");
const filterSelect = document.getElementById("filter");
const totalTasksEl = document.getElementById("total-tasks");
const completedTasksEl = document.getElementById("completed-tasks");
const pendingTasksEl = document.getElementById("pending-tasks");

let tasks = [];

async function fetchTasks() {
  try {
    const response = await fetch("/tasks");
    tasks = await response.json();
    render();
  } catch (error) {
    console.error("Unable to load tasks", error);
    taskList.innerHTML = "<div class='empty-state'>Unable to load tasks from backend.</div>";
  }
}

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function getStatusLabel(status) {
  const labels = {
    pending: "Pending",
    in_progress: "In Progress",
    completed: "Completed",
  };
  return labels[status] || status;
}

function getStatusClass(status) {
  return `status-${status}`;
}

function getFilteredTasks() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const currentFilter = filterSelect.value;

  return tasks
    .filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(searchTerm) ||
        task.description.toLowerCase().includes(searchTerm) ||
        task.subject.toLowerCase().includes(searchTerm) ||
        task.notes.toLowerCase().includes(searchTerm);
      const matchesFilter =
        currentFilter === "all" || task.status === currentFilter;

      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      const statusOrder = { completed: 2, in_progress: 1, pending: 0 };
      if (statusOrder[a.status] !== statusOrder[b.status]) {
        return statusOrder[a.status] - statusOrder[b.status];
      }
      return new Date(a.dueDate) - new Date(b.dueDate);
    });
}

function renderTasks() {
  const filteredTasks = getFilteredTasks();

  if (filteredTasks.length === 0) {
    taskList.innerHTML = "<div class='empty-state'>No tasks match your filters yet.</div>";
    return;
  }

  taskList.innerHTML = filteredTasks
    .map((task) => {
      const priorityClass = task.priority.toLowerCase();
      const statusLabel = getStatusLabel(task.status);
      const statusClass = getStatusClass(task.status);

      return `
        <article class="task-card ${statusClass}">
          <div class="task-main">
            <div class="task-top">
              <span class="task-title">${escapeHtml(task.title)}</span>
              <span class="badge badge-${priorityClass}">${escapeHtml(task.priority)}</span>
              <span class="status-badge status-${task.status}">${statusLabel}</span>
            </div>
            <div class="task-meta-top">
              <span class="task-subject">📚 ${escapeHtml(task.subject)}</span>
              <span>•</span>
              <span>Due: ${formatDate(task.dueDate)}</span>
            </div>
            <p class="task-desc">${escapeHtml(task.description || "No description added.")}</p>
            ${task.notes ? `<p class="task-notes">📝 ${escapeHtml(task.notes)}</p>` : ""}
          </div>

          <div class="task-actions">
            <select class="status-select" data-id="${task.id}">
              <option value="pending" ${task.status === "pending" ? "selected" : ""}>Pending</option>
              <option value="in_progress" ${task.status === "in_progress" ? "selected" : ""}>In Progress</option>
              <option value="completed" ${task.status === "completed" ? "selected" : ""}>Completed</option>
            </select>
            <button class="danger-btn" data-action="delete" data-id="${task.id}">Delete</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderStats() {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.status === "completed").length;
  const pending = tasks.filter((task) => task.status === "pending").length;

  totalTasksEl.textContent = total;
  completedTasksEl.textContent = completed;
  pendingTasksEl.textContent = pending;
}

async function addTask(event) {
  event.preventDefault();

  const newTask = {
    title: titleInput.value.trim(),
    subject: subjectInput.value.trim() || "General",
    description: descriptionInput.value.trim(),
    notes: notesInput.value.trim(),
    dueDate: dueDateInput.value,
    priority: priorityInput.value,
    status: statusInput.value,
    completed: statusInput.value === "completed",
  };

  if (!newTask.title || !newTask.dueDate) return;

  try {
    const response = await fetch("/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTask),
    });

    if (!response.ok) throw new Error("Unable to create task");

    const createdTask = await response.json();
    tasks.unshift(createdTask);
    render();
    taskForm.reset();
    dueDateInput.value = new Date().toISOString().slice(0, 10);
  } catch (error) {
    console.error(error);
    alert("Error creating task. Please try again.");
  }
}

async function updateTaskStatus(id, status) {
  try {
    const response = await fetch(`/tasks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        status: status,
        completed: status === "completed"
      }),
    });

    if (!response.ok) throw new Error("Unable to update task");

    const updatedTask = await response.json();
    tasks = tasks.map((item) => (item.id === id ? updatedTask : item));
    render();
  } catch (error) {
    console.error(error);
    alert("Error updating task. Please try again.");
  }
}

async function deleteTask(id) {
  if (!confirm("Are you sure you want to delete this task?")) return;

  try {
    const response = await fetch(`/tasks/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) throw new Error("Unable to delete task");

    tasks = tasks.filter((task) => task.id !== id);
    render();
  } catch (error) {
    console.error(error);
    alert("Error deleting task. Please try again.");
  }
}

function render() {
  renderStats();
  renderTasks();
}

taskForm.addEventListener("submit", addTask);

searchInput.addEventListener("input", renderTasks);
filterSelect.addEventListener("change", renderTasks);

taskList.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (button) {
    const taskId = Number(button.dataset.id);
    const action = button.dataset.action;

    if (action === "delete") deleteTask(taskId);
  }
});

taskList.addEventListener("change", (event) => {
  if (event.target.classList.contains("status-select")) {
    const taskId = Number(event.target.dataset.id);
    const status = event.target.value;
    updateTaskStatus(taskId, status);
  }
});

// Set a useful default date for the form.
dueDateInput.value = new Date().toISOString().slice(0, 10);
fetchTasks();


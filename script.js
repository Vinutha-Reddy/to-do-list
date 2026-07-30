let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "";

function init() {
    const searchInput = document.getElementById("search");
    if (searchInput) {
        searchInput.addEventListener("input", searchTasks);
    }

    const themeButton = document.getElementById("themeToggle");
    if (themeButton) {
        themeButton.addEventListener("click", toggleTheme);
    }

    const userName = localStorage.getItem("userName") || "Guest";
    const greeting = document.getElementById("userGreeting");
    if (greeting) {
        greeting.textContent = `Hi ${userName} 👋`;
    }

    displayTasks();
    updateTaskSummary();
}

function addTask() {
    let text = document.getElementById("taskInput").value.trim();
    let priority = document.getElementById("priority").value;
    let category = document.getElementById("category").value.trim();
    let date = document.getElementById("dueDate").value;
    let status = document.getElementById("status").value;

    if (text === "") {
        alert("Enter task");
        return;
    }

    let task = {
        id: Date.now(),
        text: text,
        priority: priority,
        category: category || "General",
        dueDate: date,
        status: status,
        completed: status === "Completed"
    };

    tasks.push(task);
    saveTasks();
    clearForm();
    displayTasks(getFilteredTasks());
    updateTaskSummary();
}

function clearForm() {
    document.getElementById("taskInput").value = "";
    document.getElementById("priority").value = "Medium";
    document.getElementById("category").value = "";
    document.getElementById("dueDate").value = "";
    document.getElementById("status").value = "To Do";
}

function displayTasks(filteredTasks = tasks) {
    let list = document.getElementById("taskList");
    if (!list) return;

    list.innerHTML = "";

    if (!filteredTasks.length) {
        list.innerHTML = "<tr><td colspan='5' class='empty-state'>No tasks yet</td></tr>";
        updateTaskSummary();
        return;
    }

    filteredTasks.forEach(task => {
        let row = document.createElement("tr");
        row.className = `task-row ${task.priority}`;

        row.innerHTML = `
            <td><span class="${task.completed ? "completed" : ""}">${task.text}</span></td>
            <td><span class="priority-pill ${task.priority.toLowerCase()}">${task.priority}</span></td>
            <td>${task.category || "General"}</td>
            <td>${task.dueDate || "No date"}</td>
            <td><span class="status-pill ${getStatusClass(task.status)}">${task.status || "To Do"}</span></td>
            <td>
                <button class="secondary-btn small-btn" onclick="openEditTaskPage(${task.id})">Update</button>
                <button class="delete small-btn" onclick="deleteTask(${task.id})">Delete</button>
            </td>
        `;

        list.appendChild(row);
    });

    updateTaskSummary();
}

function completeTask(id) {
    tasks.forEach(task => {
        if (task.id == id) task.completed = !task.completed;
    });

    saveTasks();
    displayTasks(getFilteredTasks());
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id != id);
    saveTasks();
    displayTasks(getFilteredTasks());
}

function searchTasks() {
    currentFilter = document.getElementById("search").value.trim().toLowerCase();
    displayTasks(getFilteredTasks());
}

function getFilteredTasks() {
    if (!currentFilter) return tasks;

    return tasks.filter(task => {
        const fields = [task.text, task.category, task.priority, task.dueDate];
        return fields.some(field => (field || "").toLowerCase().includes(currentFilter));
    });
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateTaskSummary() {
    const summary = document.getElementById("taskSummary");
    if (!summary) return;

    const remaining = tasks.filter(task => !task.completed).length;
    const total = tasks.length;
    summary.textContent = total ? `${remaining} active • ${total} total` : "";
}

function getStatusClass(status) {
    if (status === "Completed") return "completed-status";
    if (status === "In Progress") return "in-progress";
    return "to-do";
}

function toggleTheme() {
    document.body.classList.toggle("dark");
    const button = document.getElementById("themeToggle");
    if (button) {
        button.textContent = document.body.classList.contains("dark") ? "☀️ Light Mode" : "🌙 Dark Mode";
    }
}

function openAddTaskPage() {
    window.location.href = "add-task.html";
}

function openEditTaskPage(id) {
    localStorage.setItem("editTaskId", id);
    window.location.href = "edit-task.html";
}

function logoutUser() {
    localStorage.removeItem("userName");
    window.location.href = "index.html";
}

window.addTask = addTask;
window.completeTask = completeTask;
window.deleteTask = deleteTask;
window.searchTasks = searchTasks;
window.toggleTheme = toggleTheme;
window.openAddTaskPage = openAddTaskPage;
window.openEditTaskPage = openEditTaskPage;
window.logoutUser = logoutUser;

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
} else {
    init();
}

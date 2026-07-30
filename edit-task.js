function loadTaskForEdit() {
    const taskId = Number(localStorage.getItem("editTaskId"));
    const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    const task = tasks.find(t => t.id === taskId);

    if (!task) {
        window.location.href = "dashboard.html";
        return;
    }

    document.getElementById("taskInput").value = task.text || "";
    document.getElementById("priority").value = task.priority || "Medium";
    document.getElementById("category").value = task.category || "";
    document.getElementById("dueDate").value = task.dueDate || "";
    document.getElementById("status").value = task.status || "To Do";
}

function saveEditedTask() {
    const taskId = Number(localStorage.getItem("editTaskId"));
    const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    const taskIndex = tasks.findIndex(t => t.id === taskId);

    if (taskIndex === -1) {
        alert("Task not found");
        return;
    }

    const text = document.getElementById("taskInput").value.trim();
    if (!text) {
        alert("Enter task");
        return;
    }

    tasks[taskIndex] = {
        ...tasks[taskIndex],
        text,
        priority: document.getElementById("priority").value,
        category: document.getElementById("category").value.trim() || "General",
        dueDate: document.getElementById("dueDate").value,
        status: document.getElementById("status").value,
        completed: document.getElementById("status").value === "Completed"
    };

    localStorage.setItem("tasks", JSON.stringify(tasks));
    localStorage.removeItem("editTaskId");
    window.location.href = "dashboard.html";
}

window.addEventListener("DOMContentLoaded", loadTaskForEdit);

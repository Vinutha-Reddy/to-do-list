function saveNewTask() {
    const text = document.getElementById("taskInput").value.trim();
    const priority = document.getElementById("priority").value;
    const category = document.getElementById("category").value.trim();
    const date = document.getElementById("dueDate").value;
    const status = document.getElementById("status").value;

    if (!text) {
        alert("Enter task");
        return;
    }

    const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    tasks.push({
        id: Date.now(),
        text,
        priority,
        category: category || "General",
        dueDate: date,
        status,
        completed: status === "Completed"
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
    window.location.href = "dashboard.html";
}

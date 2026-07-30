function getUsers() {
    return JSON.parse(localStorage.getItem("users") || "[]");
}

function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

window.clearOldUsers = function() {
    localStorage.removeItem("users");
    localStorage.removeItem("userName");
};

window.register = function() {
    const name = document.getElementById("name")?.value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    if (!name || !email || !password) {
        alert("Please fill in all fields.");
        return;
    }

    const users = getUsers();
    if (users.some(user => user.email === email)) {
        alert("This email is already registered.");
        return;
    }

    users.push({ name, email, password });
    saveUsers(users);

    alert("Account created successfully. Please login.");
    window.location.href = "login.html";
};

window.login = function() {
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    const users = getUsers();
    const user = users.find(user => user.email === email && user.password === password);

    if (!user) {
        alert("Invalid email or password.");
        return;
    }

    localStorage.setItem("userName", user.name);
    alert("Login successful.");
    window.location.href = "dashboard.html";
};

if (window.location.pathname.endsWith("register.html")) {
    window.clearOldUsers();
}

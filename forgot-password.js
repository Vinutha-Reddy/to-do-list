function changePassword() {
    const email = document.getElementById("email").value.trim();
    const newPassword = document.getElementById("newPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (!email || !newPassword || !confirmPassword) {
        alert("Please fill in all fields");
        return;
    }

    if (newPassword !== confirmPassword) {
        alert("Passwords do not match");
        return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const existingUser = users.find(user => user.email === email);

    if (!existingUser) {
        alert("No account found with that email");
        return;
    }

    existingUser.password = newPassword;
    localStorage.setItem("users", JSON.stringify(users));
    alert("Password changed successfully");
    window.location.href = "index.html";
}

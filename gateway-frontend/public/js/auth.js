// public/js/auth.js

function login() {
    const email = document.getElementById("email");
    const password = document.getElementById("password");

    if (!email.value || !password.value) {
        alert("Please fill in all fields");
        return;
    }

    const loginBtn = document.querySelector("button");
    loginBtn.disabled = true;
    loginBtn.textContent = "Logging in...";

    fetch("/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            email: email.value,
            password: password.value
        })
    })
    .then(r => r.json())
    .then(d => {
        if (d.token) {
            // ✅ CORRECT WAY
            localStorage.setItem("token", d.token);
            localStorage.setItem("user", JSON.stringify(d.user));
            
            alert("Login successful!");
            location.href = "/dashboard.html";
        } else {
            alert(d.message || "Login failed");
            loginBtn.disabled = false;
            loginBtn.textContent = "Login";
        }
    })
    .catch(err => {
        alert("Connection error");
        loginBtn.disabled = false;
        loginBtn.textContent = "Login";
    });
}

function logout() {
    if (confirm("Logout?")) {
        localStorage.clear();
        location.href = "/index.html";
    }
}

// Helper function to get user info
function getUser() {
    return JSON.parse(localStorage.getItem("user") || '{}');
}

function getToken() {
    return localStorage.getItem("token");
}

function isAdmin() {
    const user = getUser();
    return user.role === "admin";
}
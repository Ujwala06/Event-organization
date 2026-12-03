// Show the Sign Up form
function showSignup() {
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("signupForm").style.display = "block";
}

// Show the Login form
function showLogin() {
    document.getElementById("signupForm").style.display = "none";
    document.getElementById("loginForm").style.display = "block";
}

// Create a new account
async function signup() {
    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("newPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (fullName === "" || email === "" || password === "") {
        alert("Please fill in all fields.");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    try {
        const response = await fetch("http://localhost:8080/api/auth/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                fullName: fullName,
                email: email,
                password: password,
                phone: "1234567890" // Backend requires a phone field
            })
        });

        if (!response.ok) {
            const err = await response.text();
            throw new Error(err || "Registration failed.");
        }

        const data = await response.json();
        alert(data.message || "Registration Successful!");
        showLogin();
    } catch (error) {
        alert("Error during registration: " + error.message);
    }
}

// Login
async function login() {
    const email = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    if (email === "" || password === "") {
        alert("Please fill in all fields.");
        return;
    }

    if (email.toLowerCase() === "admin@gmail.com") {
        alert("Administrators must sign in through the dedicated Admin Portal.");
        window.location.href = "admin_login.html";
        return;
    }

    try {
        const response = await fetch("http://localhost:8080/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password })
        });

        if (!response.ok) {
            throw new Error("Invalid Email or Password.");
        }

        const data = await response.json();
        alert("Login Successful!");

        localStorage.setItem("token", data.token);
        localStorage.setItem("email", email);

        window.location.href = "index.html";
    } catch (error) {
        alert("Error: " + error.message);
    }
}
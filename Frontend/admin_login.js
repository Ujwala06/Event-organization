async function adminLogin() {
    const email = document.getElementById("adminEmail").value.trim();
    const password = document.getElementById("adminPassword").value;

    if (email === "" || password === "") {
        alert("Please fill in all fields.");
        return;
    }

    if (email.toLowerCase() !== "admin@gmail.com") {
        alert("Access Denied: Only administrators are authorized to log in here.");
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
        alert("Admin Login Successful!");

        localStorage.setItem("token", data.token);
        localStorage.setItem("email", email);

        window.location.href = "admin.html";
    } catch (error) {
        alert("Error: " + error.message);
    }
}

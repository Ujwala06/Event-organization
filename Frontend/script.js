// Welcome Message, Success Page population & Auth Checker
window.onload = function () {
    if (document.getElementById("transactionID")) {
        const student = JSON.parse(localStorage.getItem("studentRegistration"));
        const txnId = localStorage.getItem("transactionID");
        if (student) {
            document.getElementById("studentName").innerText = student.name;
            document.getElementById("regNo").innerText = student.regNo;
            document.getElementById("eventName").innerText = student.event;
            document.getElementById("amount").innerText = student.fee;
        }
        if (txnId) {
            document.getElementById("transactionID").innerText = txnId;
        }
    } else if (document.getElementById("nav-links")) {
        // We are on index.html, check auth state
        checkAuthState();
        
        // Only alert welcome message if it's the first visit of session
        if (!sessionStorage.getItem("welcomed")) {
            sessionStorage.setItem("welcomed", "true");
            setTimeout(() => {
                alert("🎉 Welcome to EUPHORIA 2K27!\nDepartment of Computer Science and Engineering\nVIT Vellore");
            }, 500);
        }
    }
};

// Check auth state and update navbar and dashboard
function checkAuthState() {
    const token = localStorage.getItem("token");
    const email = localStorage.getItem("email");
    const navLinks = document.getElementById("nav-links");
    const authNav = document.getElementById("auth-nav");

    if (!navLinks) return;

    if (token && email) {
        // User is logged in
        if (authNav) {
            authNav.remove();
        }

        // Add specific links based on role
        if (email.toLowerCase() === "admin@gmail.com") {
            const adminLi = document.createElement("li");
            adminLi.innerHTML = `<a href="admin.html" style="color: #ff4fa7; font-weight: bold;"><i class="fa-solid fa-user-shield"></i> Admin Dashboard</a>`;
            navLinks.appendChild(adminLi);
        } else {
            const dashboardLi = document.createElement("li");
            dashboardLi.innerHTML = `<a href="#my-registrations"><i class="fa-solid fa-id-card"></i> My Dashboard</a>`;
            navLinks.appendChild(dashboardLi);

            // Show and load registrations dashboard
            const dashboardSection = document.getElementById("my-registrations");
            if (dashboardSection) {
                dashboardSection.style.display = "block";
                loadStudentDashboard(email, token);
            }
        }

        // Add greeting & Logout
        const userGreetingLi = document.createElement("li");
        userGreetingLi.className = "user-greeting";
        userGreetingLi.innerHTML = `<span style="color: #fff; padding: 10px 15px; display: inline-block; font-weight: 500;"><i class="fa-solid fa-user-circle" style="color: #ff4fa7;"></i> ${email.split('@')[0]}</span>`;
        navLinks.appendChild(userGreetingLi);

        const logoutLi = document.createElement("li");
        logoutLi.innerHTML = `<a href="#" id="logout-btn" class="logout-btn" style="color: #ff4757;"><i class="fa-solid fa-right-from-bracket"></i> Logout</a>`;
        navLinks.appendChild(logoutLi);

        // Add event listener for logout
        document.getElementById("logout-btn").addEventListener("click", function(e) {
            e.preventDefault();
            localStorage.clear();
            alert("Logged out successfully.");
            window.location.reload();
        });
    }
}

// Fetch and load student's registrations
async function loadStudentDashboard(email, token) {
    const container = document.getElementById("registrations-container");
    if (!container) return;

    container.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: #aaa; padding: 40px;"><i class="fas fa-spinner fa-spin fa-2x" style="color: #ff4fa7;"></i><br><br>Loading your registrations...</div>`;

    try {
        const response = await fetch(`http://localhost:8080/api/registrations/my?email=${email}`, {
            headers: {
                "Authorization": "Bearer " + token,
                "Accept": "application/json"
            }
        });

        if (!response.ok) {
            throw new Error("Failed to fetch registrations.");
        }

        const regs = await response.json();
        container.innerHTML = "";

        if (regs.length === 0) {
            container.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 45px 20px; background: rgba(255, 255, 255, 0.02); border-radius: 12px; border: 1px dashed rgba(255,255,255,0.15);">
                    <p style="color: #bbb; font-size: 1.1rem; margin-bottom: 20px;">You haven't registered for any events yet!</p>
                    <a href="#technical" class="btn" style="text-decoration: none; display: inline-block; padding: 10px 24px;">Browse Events</a>
                </div>
            `;
            return;
        }

        regs.forEach(r => {
            const card = document.createElement("div");
            card.className = "dashboard-reg-card";
            
            // Format card styling and details
            const isConfirmed = r.status === "CONFIRMED";
            const statusText = isConfirmed ? "Paid" : "Pending Payment";
            const statusColor = isConfirmed ? "#2ecc71" : "#e67e22";
            const statusBg = isConfirmed ? "rgba(46, 204, 113, 0.1)" : "rgba(230, 126, 34, 0.1)";
            
            let actionBtn = "";
            if (!isConfirmed) {
                actionBtn = `
                    <button class="pay-btn" onclick="goToPayment('${r.registrationId}', '${r.eventTitle}', '${r.registrationFee || 200}')" style="background: linear-gradient(135deg, #ff4fa7, #ff758c); border: none; padding: 8px 16px; border-radius: 6px; color: white; cursor: pointer; font-weight: 600; display: inline-flex; align-items: center; gap: 8px;">
                        <i class="fa-solid fa-credit-card"></i> Pay Now
                    </button>
                `;
            } else {
                actionBtn = `
                    <button class="ticket-btn" onclick="viewReceipt('${r.registrationId}', '${r.eventTitle}')" style="background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.2); padding: 8px 16px; border-radius: 6px; color: white; cursor: pointer; font-weight: 600; display: inline-flex; align-items: center; gap: 8px;">
                        <i class="fa-solid fa-ticket"></i> View Receipt
                    </button>
                `;
            }

            card.innerHTML = `
                <div style="background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.05); padding: 25px; border-radius: 12px; transition: all 0.3s ease; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                        <h4 style="margin: 0; font-size: 1.25rem; color: #fff; font-weight: 600;">${r.eventTitle}</h4>
                        <span style="font-size: 0.8rem; padding: 4px 10px; border-radius: 20px; font-weight: bold; color: ${statusColor}; background: ${statusBg}; border: 1px solid ${statusColor}30;">
                            ${statusText}
                        </span>
                    </div>
                    <div style="color: #aaa; font-size: 0.9rem; line-height: 1.8; margin-bottom: 20px;">
                        <div><i class="fa-solid fa-calendar" style="color: #ff4fa7; width: 20px;"></i> Feb 20, 2027</div>
                        <div><i class="fa-solid fa-location-dot" style="color: #ff4fa7; width: 20px;"></i> VIT Vellore (CSE Dept)</div>
                        <div><i class="fa-solid fa-receipt" style="color: #ff4fa7; width: 20px;"></i> ID: REG-${1000 + r.registrationId}</div>
                    </div>
                    <div>
                        ${actionBtn}
                    </div>
                </div>
            `;
            
            container.appendChild(card);
        });

    } catch (err) {
        console.error(err);
        container.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: #ff4757; padding: 20px;"><i class="fas fa-exclamation-triangle"></i> Error loading registrations. Please verify the backend service is running.</div>`;
    }
}

// Global action handler for paying a pending registration
window.goToPayment = function (registrationId, eventTitle, registrationFee) {
    const student = {
        registrationId: registrationId,
        name: localStorage.getItem("email").split('@')[0],
        event: eventTitle,
        fee: "₹" + registrationFee
    };
    localStorage.setItem("studentRegistration", JSON.stringify(student));
    window.location.href = "payment.html";
};

// Global action handler for viewing receipt of a confirmed registration
window.viewReceipt = function (registrationId, eventTitle) {
    const student = {
        registrationId: registrationId,
        name: localStorage.getItem("email").split('@')[0],
        regNo: "REG-" + (1000 + parseInt(registrationId)),
        event: eventTitle,
        fee: "₹200"
    };
    localStorage.setItem("studentRegistration", JSON.stringify(student));
    localStorage.setItem("transactionID", "TXN-" + (100000 + parseInt(registrationId)));
    window.location.href = "sucess.html";
};

function downloadReceipt() {
    alert("Receipt Downloaded Successfully!");
}

// Smooth Scrolling
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function (e) {
        // Only prevent default if it's an anchor on the same page
        const href = this.getAttribute('href');
        if (href && href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        }
    });
});

// Navbar Shadow
window.addEventListener("scroll", function () {
    const nav = document.querySelector("nav");
    if (nav) {
        if (window.scrollY > 30) {
            nav.style.boxShadow = "0 8px 25px rgba(0,0,0,0.2)";
        } else {
            nav.style.boxShadow = "none";
        }
    }
});

// Event Card Animation
const cards = document.querySelectorAll(".card");
cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-12px) scale(1.04)";
    });
    card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0px) scale(1)";
    });
});

// Login Button (with safety check)
const loginBtn = document.getElementById("loginBtn");
if (loginBtn) {
    loginBtn.addEventListener("click", function () {
        const username = prompt("Enter Username");
        if (username === null) return;
        const password = prompt("Enter Password");
        if (password === null) return;
        if (username === "admin" && password === "admin123") {
            alert("✅ Admin Login Successful");
        } else if (username === "student" && password === "student123") {
            alert("🎓 Student Login Successful");
        } else {
            alert("❌ Invalid Username or Password");
        }
    });
}

// Explore Button
const exploreBtn = document.querySelector(".btn");
if (exploreBtn) {
    exploreBtn.addEventListener("click", function () {
        alert("Explore all Technical & Non-Technical Events below!");
    });
}

// Scroll To Top Button
const topBtn = document.createElement("button");
topBtn.innerHTML = "⬆";
topBtn.style.position = "fixed";
topBtn.style.bottom = "20px";
topBtn.style.right = "20px";
topBtn.style.padding = "12px 16px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.background = "#ff4fa7";
topBtn.style.color = "white";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.fontSize = "20px";
topBtn.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

console.log("EUPHORIA 2K27 Website Loaded Successfully");
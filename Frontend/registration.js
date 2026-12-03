let eventsMap = {}; // Maps event title -> event object

window.onload = async function () {
    const token = localStorage.getItem("token");
    if (!token) {
        alert("Please login first to register for events.");
        window.location.href = "login.html";
        return;
    }

    // Set logged-in user email in the email field if available
    const loggedInEmail = localStorage.getItem("email");
    if (loggedInEmail) {
        document.getElementById("email").value = loggedInEmail;
    }

    await fetchEvents();
}

async function fetchEvents() {
    try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://localhost:8080/api/events", {
            headers: {
                "Authorization": "Bearer " + token
            }
        });
        if (response.ok) {
            const events = await response.json();
            const eventSelect = document.getElementById("event");
            eventSelect.innerHTML = ""; // Clear hardcoded list
            
            events.forEach(e => {
                const opt = document.createElement("option");
                opt.value = e.title;
                opt.textContent = e.title;
                eventSelect.appendChild(opt);
                eventsMap[e.title] = e;
            });
            
            // Check for event query parameter
            const urlParams = new URLSearchParams(window.location.search);
            const urlEvent = urlParams.get('event');
            if (urlEvent) {
                const decodedEvent = decodeURIComponent(urlEvent).trim().toLowerCase();
                for (let option of eventSelect.options) {
                    if (option.value.trim().toLowerCase() === decodedEvent) {
                        eventSelect.value = option.value;
                        break;
                    }
                }
            }

            updateFee();
        }
    } catch (err) {
        console.error("Error fetching events:", err);
    }
}

function updateFee() {
    const selectedTitle = document.getElementById("event").value;
    const eventObj = eventsMap[selectedTitle];
    if (eventObj) {
        document.getElementById("fee").value = "₹" + eventObj.registrationFee;
    } else {
        document.getElementById("fee").value = "₹0";
    }
}

// Add event listener to select element for updates
document.getElementById("event").addEventListener("change", updateFee);

async function registerStudent() {
    const token = localStorage.getItem("token");
    const name = document.getElementById("studentName").value.trim();
    const regNo = document.getElementById("regNo").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const college = document.getElementById("college").value.trim();
    const department = document.getElementById("department").value;
    const year = document.getElementById("year").value;
    const selectedTitle = document.getElementById("event").value;
    const paymentMethod = document.getElementById("paymentMethod").value;

    if (name === "" || regNo === "" || email === "" || phone === "" || college === "") {
        alert("Please fill in all fields.");
        return;
    }

    const eventObj = eventsMap[selectedTitle];
    if (!eventObj) {
        alert("Selected event not found.");
        return;
    }

    try {
        const response = await fetch(`http://localhost:8080/api/registrations?email=${email}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify({
                eventId: eventObj.id
            })
        });

        if (!response.ok) {
            const err = await response.text();
            throw new Error(err || "Failed to register for the event.");
        }

        const data = await response.json();

        const student = {
            registrationId: data.registrationId,
            name: name,
            regNo: regNo,
            email: email,
            phone: phone,
            college: college,
            department: department,
            year: year,
            event: selectedTitle,
            fee: "₹" + eventObj.registrationFee,
            paymentMethod: paymentMethod
        };

        localStorage.setItem("studentRegistration", JSON.stringify(student));
        window.location.href = "payment.html";
    } catch (error) {
        alert("Registration failed: " + error.message);
    }
}
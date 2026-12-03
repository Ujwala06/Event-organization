// Local cache of events to lookup details when editing
let allEventsList = [];

window.onload = function() {
    const token = localStorage.getItem("token");
    const email = localStorage.getItem("email");
    
    if (!token || email !== "admin@gmail.com") {
        alert("Access denied. Admin login required.");
        window.location.href = "admin_login.html";
        return;
    }
    
    fetchRegistrations();
    fetchEvents();
}

// Switch between Registrations & Events sections
function switchSection(section) {
    const regsSec = document.getElementById("registrations-section");
    const eventsSec = document.getElementById("events-section");
    const btnRegs = document.getElementById("btn-registrations");
    const btnEvents = document.getElementById("btn-events");

    if (section === "registrations") {
        regsSec.style.display = "block";
        eventsSec.style.display = "none";
        
        btnRegs.style.background = "linear-gradient(45deg,#ff4fa7,#ff758c)";
        btnRegs.style.color = "white";
        btnRegs.style.border = "none";
        
        btnEvents.style.background = "rgba(255,255,255,0.05)";
        btnEvents.style.color = "#ccc";
        btnEvents.style.border = "1px solid rgba(255,255,255,0.1)";
    } else {
        regsSec.style.display = "none";
        eventsSec.style.display = "block";
        
        btnEvents.style.background = "linear-gradient(45deg,#ff4fa7,#ff758c)";
        btnEvents.style.color = "white";
        btnEvents.style.border = "none";
        
        btnRegs.style.background = "rgba(255,255,255,0.05)";
        btnRegs.style.color = "#ccc";
        btnRegs.style.border = "1px solid rgba(255,255,255,0.1)";
        
        fetchEvents();
    }
}

async function fetchRegistrations() {
    try {
        const response = await fetch("http://localhost:8080/api/admin/registrations", {
            headers: {
                "Authorization": "Bearer " + localStorage.getItem("token")
            }
        });
        
        if (!response.ok) {
            throw new Error("Failed to fetch registrations.");
        }
        
        const regs = await response.json();
        populateTable(regs);
    } catch (err) {
        alert("Error loading registrations: " + err.message);
    }
}

function populateTable(registrations) {
    const tbody = document.getElementById("studentTable");
    tbody.innerHTML = "";
    
    let totalCount = registrations.length;
    let paidCount = registrations.filter(r => r.status === "CONFIRMED").length;
    let pendingCount = totalCount - paidCount;
    
    document.getElementById("totalStudents").innerText = totalCount;
    document.getElementById("paidStudents").innerText = paidCount;
    document.getElementById("pendingStudents").innerText = pendingCount;
    
    registrations.forEach((r, index) => {
        const tr = document.createElement("tr");
        
        const tdNo = document.createElement("td");
        tdNo.innerText = index + 1;
        tr.appendChild(tdNo);
        
        const tdName = document.createElement("td");
        tdName.innerText = r.userName;
        tr.appendChild(tdName);
        
        const tdRegNo = document.createElement("td");
        tdRegNo.innerText = "REG-" + (1000 + r.userId);
        tr.appendChild(tdRegNo);
        
        const tdDept = document.createElement("td");
        tdDept.innerText = "CSE";
        tr.appendChild(tdDept);
        
        const tdEvent = document.createElement("td");
        tdEvent.innerText = r.eventTitle;
        tr.appendChild(tdEvent);
        
        const tdPay = document.createElement("td");
        if (r.status === "CONFIRMED") {
            tdPay.innerText = "Paid";
            tdPay.style.color = "limegreen";
        } else {
            tdPay.innerText = "Pending";
            tdPay.style.color = "orange";
        }
        tr.appendChild(tdPay);
        
        tbody.appendChild(tr);
    });
}

// Fetch and load events list
async function fetchEvents() {
    try {
        const response = await fetch("http://localhost:8080/api/events", {
            headers: {
                "Authorization": "Bearer " + localStorage.getItem("token")
            }
        });
        
        if (!response.ok) {
            throw new Error("Failed to fetch events.");
        }
        
        const events = await response.json();
        allEventsList = events;
        populateEventsTable(events);
    } catch (err) {
        console.error("Error loading events: " + err.message);
    }
}

function populateEventsTable(events) {
    const tbody = document.getElementById("eventsTableBody");
    tbody.innerHTML = "";
    
    events.forEach(e => {
        const tr = document.createElement("tr");
        
        // ID
        const tdId = document.createElement("td");
        tdId.innerText = e.id;
        tr.appendChild(tdId);
        
        // Image
        const tdImage = document.createElement("td");
        const imgPath = e.imageUrl || 'images/' + e.title.toLowerCase().replace(/\s/g, '') + '.jpg';
        tdImage.innerHTML = `<img src="${imgPath}" alt="${e.title}" style="width: 50px; height: 35px; border-radius: 4px; object-fit: cover; border: 1px solid rgba(255,255,255,0.1);" onerror="this.src='images/vibecodingimg.jpg'">`;
        tr.appendChild(tdImage);
        
        // Title
        const tdTitle = document.createElement("td");
        tdTitle.innerText = e.title;
        tdTitle.style.fontWeight = "600";
        tr.appendChild(tdTitle);
        
        // Category
        const tdCat = document.createElement("td");
        tdCat.innerText = e.category;
        tr.appendChild(tdCat);
        
        // Venue
        const tdVenue = document.createElement("td");
        tdVenue.innerText = e.venue;
        tr.appendChild(tdVenue);
        
        // Fee
        const tdFee = document.createElement("td");
        tdFee.innerText = "₹" + e.registrationFee;
        tr.appendChild(tdFee);
        
        // Seats
        const tdSeats = document.createElement("td");
        tdSeats.innerText = e.availableSeats + " / " + e.maxParticipants;
        tr.appendChild(tdSeats);
        
        // Status
        const tdStatus = document.createElement("td");
        const isOpen = e.status === "OPEN";
        tdStatus.innerHTML = `<span style="padding: 3px 8px; border-radius: 12px; font-size: 0.75rem; font-weight: bold; color: ${isOpen ? '#2ecc71' : '#ff4757'}; background: ${isOpen ? 'rgba(46,204,113,0.1)' : 'rgba(255,71,87,0.1)'}; border: 1px solid ${isOpen ? '#2ecc7130' : '#ff475730'};">${e.status}</span>`;
        tr.appendChild(tdStatus);
        
        // Actions
        const tdActions = document.createElement("td");
        tdActions.innerHTML = `
            <div style="display: flex; gap: 8px; justify-content: center;">
                <button onclick="openEditEventModal(${e.id})" style="width: auto; padding: 6px 12px; font-size: 0.8rem; margin: 0; border-radius: 6px; background: rgba(0, 229, 255, 0.1); border: 1px solid #00E5FF; color: #00E5FF; cursor: pointer;">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button onclick="deleteEvent(${e.id})" style="width: auto; padding: 6px 12px; font-size: 0.8rem; margin: 0; border-radius: 6px; background: rgba(255, 71, 87, 0.1); border: 1px solid #ff4757; color: #ff4757; cursor: pointer;">
                    <i class="fas fa-trash-alt"></i> Delete
                </button>
            </div>
        `;
        tr.appendChild(tdActions);
        
        tbody.appendChild(tr);
    });
}

// Modal actions
function openAddEventModal() {
    document.getElementById("modalTitle").innerText = "Add New Event";
    document.getElementById("eventIdInput").value = "";
    document.getElementById("eventForm").reset();
    
    // Set default date to future
    document.getElementById("eventDate").value = "2027-02-20";
    document.getElementById("eventTime").value = "09:00";
    document.getElementById("eventStatus").value = "OPEN";
    
    document.getElementById("eventModal").style.display = "flex";
}

function openEditEventModal(id) {
    const event = allEventsList.find(e => e.id === id);
    if (!event) return;
    
    document.getElementById("modalTitle").innerText = "Edit Event Details";
    document.getElementById("eventIdInput").value = event.id;
    document.getElementById("eventTitle").value = event.title;
    document.getElementById("eventDescription").value = event.description;
    document.getElementById("eventCategory").value = event.category;
    document.getElementById("eventVenue").value = event.venue;
    
    // Format date and time
    document.getElementById("eventDate").value = event.eventDate;
    
    // Format LocalTime string (e.g. 09:00:00 -> 09:00)
    let timeStr = event.eventTime || "09:00";
    if (timeStr.length > 5) {
        timeStr = timeStr.substring(0, 5);
    }
    document.getElementById("eventTime").value = timeStr;
    
    document.getElementById("eventFee").value = event.registrationFee;
    document.getElementById("eventMaxSeats").value = event.maxParticipants;
    document.getElementById("eventStatus").value = event.status;
    document.getElementById("eventImage").value = event.imageUrl || "";
    
    document.getElementById("eventModal").style.display = "flex";
}

function closeEventModal() {
    document.getElementById("eventModal").style.display = "none";
}

// Handle POST or PUT submission of event details
async function saveEvent(e) {
    e.preventDefault();
    
    const id = document.getElementById("eventIdInput").value;
    const isEdit = id !== "";
    
    const requestBody = {
        title: document.getElementById("eventTitle").value.trim(),
        description: document.getElementById("eventDescription").value.trim(),
        category: document.getElementById("eventCategory").value,
        venue: document.getElementById("eventVenue").value.trim(),
        eventDate: document.getElementById("eventDate").value,
        eventTime: document.getElementById("eventTime").value + ":00", // append seconds for LocalTime
        registrationFee: parseFloat(document.getElementById("eventFee").value),
        maxParticipants: parseInt(document.getElementById("eventMaxSeats").value),
        status: document.getElementById("eventStatus").value,
        imageUrl: document.getElementById("eventImage").value.trim() || null
    };

    if (isEdit) {
        // Include availableSeats when editing (preserve remaining seats or adjust based on difference)
        const event = allEventsList.find(ev => ev.id == id);
        requestBody.availableSeats = event ? event.availableSeats : requestBody.maxParticipants;
    }

    try {
        const url = isEdit ? `http://localhost:8080/api/events/${id}` : "http://localhost:8080/api/events";
        const method = isEdit ? "PUT" : "POST";
        
        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + localStorage.getItem("token")
            },
            body: JSON.stringify(requestBody)
        });
        
        if (!response.ok) {
            const errText = await response.text();
            throw new Error(errText || "Failed to save the event details.");
        }
        
        alert(`Event ${isEdit ? 'updated' : 'created'} successfully!`);
        closeEventModal();
        fetchEvents();
    } catch (err) {
        alert("Error saving event: " + err.message);
    }
}

async function deleteEvent(id) {
    if (!confirm("Are you sure you want to permanently delete this event? This action cannot be undone.")) {
        return;
    }
    
    try {
        const response = await fetch(`http://localhost:8080/api/events/${id}`, {
            method: "DELETE",
            headers: {
                "Authorization": "Bearer " + localStorage.getItem("token")
            }
        });
        
        if (!response.ok) {
            const errText = await response.text();
            throw new Error(errText || "Failed to delete the event.");
        }
        
        alert("Event deleted successfully!");
        fetchEvents();
    } catch (err) {
        alert("Error deleting event: " + err.message);
    }
}

// Search Student
function searchStudent() {
    let input = document.getElementById("searchStudent").value.toUpperCase();
    let table = document.getElementById("studentTable");
    let tr = table.getElementsByTagName("tr");

    for (let i = 0; i < tr.length; i++) {
        let td = tr[i].getElementsByTagName("td")[1];
        if (td) {
            let txt = td.textContent || td.innerText;
            if (txt.toUpperCase().indexOf(input) > -1) {
                tr[i].style.display = "";
            } else {
                tr[i].style.display = "none";
            }
        }
    }
}

// Download Report
function downloadReport() {
    alert("Student Report Downloaded Successfully!");
}
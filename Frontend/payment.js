// Load registration details
window.onload = function () {
    const student = JSON.parse(localStorage.getItem("studentRegistration"));
    if (student) {
        document.getElementById("studentName").value = student.name;
        document.getElementById("eventName").value = student.event;
        document.getElementById("amount").value = student.fee;
    } else {
        alert("Registration details not found.");
    }
}

// Simulate Payment
async function payNow() {
    const student = JSON.parse(localStorage.getItem("studentRegistration"));
    if (!student || !student.registrationId) {
        alert("No active registration found to pay for.");
        return;
    }

    const method = document.getElementById("paymentMethod").value;
    const details = document.getElementById("paymentDetails").value.trim();

    if (method === "") {
        alert("Please select a payment method.");
        return;
    }

    if (details === "") {
        alert("Please enter your payment details.");
        return;
    }

    // Map method string to backend PaymentMethod enum (UPI, CARD, NET_BANKING, WALLET)
    let paymentMethodEnum = "UPI";
    if (method === "Credit Card" || method === "Debit Card") {
        paymentMethodEnum = "CARD";
    } else if (method === "Net Banking") {
        paymentMethodEnum = "NET_BANKING";
    } else if (method === "UPI") {
        paymentMethodEnum = "UPI";
    }

    try {
        const response = await fetch("http://localhost:8080/api/payments/pay", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + localStorage.getItem("token")
            },
            body: JSON.stringify({
                registrationId: student.registrationId,
                paymentMethod: paymentMethodEnum
            })
        });

        if (!response.ok) {
            const err = await response.text();
            throw new Error(err || "Payment failed.");
        }

        const payData = await response.json();
        
        // Save transaction ID and redirect to sucess.html
        localStorage.setItem("transactionID", payData.transactionId);
        window.location.href = "sucess.html";
    } catch (error) {
        alert("Error during payment: " + error.message);
    }
}
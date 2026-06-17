const button = document.getElementById("order-btn");

button.onclick = function () {

    alert("Your coffee is brewing ☕");

};

const sendBtn = document.getElementById("send-btn");

sendBtn.onclick = async function () {

    try {

        const name = document.getElementById("name").value;

        const email = document.getElementById("email").value;

        const message = document.getElementById("message").value;

        const response = await fetch("http://localhost:5000/contact", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name,
                email,
                message
            })

        });

        const data = await response.json();

        alert(data.message);

    }

    catch (error) {

        alert("Server not available");

    }

};
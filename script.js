const form = document.getElementById("bookingForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    const phone = document.getElementById("phone").value;

    const visitors = document.getElementById("visitors").value;

    const booking = {

        name: name,

        phone: phone,

        visitors: visitors,

        number: "EXP-" + Math.floor(100000 + Math.random() * 900000)

    };

    localStorage.setItem("booking", JSON.stringify(booking));

    window.location.href = "confirmation.html";

});
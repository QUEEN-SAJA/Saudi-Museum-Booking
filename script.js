const form = document.getElementById("bookingForm");

form.addEventListener("submit", async function(event) {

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

    const button = form.querySelector("button");

    button.disabled = true;

    button.textContent = "جارٍ تأكيد الحجز...";

    try {

        const response = await fetch("https://formspree.io/f/xkjbrbzy", {

            method: "POST",

            body: new FormData(form),

            headers: {

                "Accept": "application/json"

            }

        });

        if (response.ok) {

            localStorage.setItem("booking", JSON.stringify(booking));

            window.location.href = "confirmation.html";

        } else {

            alert("تعذر إرسال الحجز، حاولي مرة ثانية.");

            button.disabled = false;

            button.textContent = "تأكيد الحجز";

        }

    } catch (error) {

        alert("حدث خطأ في الاتصال، حاولي مرة ثانية.");

        button.disabled = false;

        button.textContent = "تأكيد الحجز";

    }

});

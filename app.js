function bookNow() {
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const service = document.getElementById('service').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const textarea = document.getElementById('textarea').value; // ← add a time input in your HTML

    const message = `
    Booking Request

    Name: ${name}
    Phone: ${phone}
    Service: ${service}
    Date: ${date}
    Time: ${time}
    Note: ${textarea}`;

    const whatsappNumber = "2348068579292";
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
    console.log(message)
}

function fun(e) {
    e.preventDefault();

    const form = e.target;
    const data = {
        name: form.name.value.trim(),
        number: form.number.value.trim(),
        email: form.email.value.trim(),
        date: form.date.value.trim(),
        time: form.time.value.trim(),
    };

    localStorage.setItem("bookingdata", JSON.stringify(data));

    alert("Booking Successful");

    form.reset();
    return true;
}
function toggleMenu() {
      const menu = document.querySelector('.anchor_links');
      menu.classList.toggle('open');
    }
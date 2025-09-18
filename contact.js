
function fun(e) {
    e.preventDefault();

    const form = e.target;
    const data = {
        name: form.name.value.trim(),
        phone: form.phone.value.trim(),
        email: form.email.value.trim(),
        message: form.message.value.trim()
    };

    localStorage.setItem("Contact Data", JSON.stringify(data));

    alert("Submit Successful");
    form.reset();
    return true;
}
function toggleMenu() {
      const menu = document.querySelector('.anchor_links');
      menu.classList.toggle('open');
    }
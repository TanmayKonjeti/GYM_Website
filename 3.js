function fun(e){
    e.preventDefault();

    const form=e.target;
    const data={
        name: form.name.value.trim(),
        email: form.email.value.trim(),
        phone: form.phone.value.trim(),
        date: form.date.value.trim()
    };
    localStorage.setItem("Free trail data",JSON.stringify(data))
    alert("🎉 3-day free trial booked successfully!");
    form.reset();
    return true;
}
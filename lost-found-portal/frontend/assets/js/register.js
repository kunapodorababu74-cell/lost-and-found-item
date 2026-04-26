const form = document.getElementById("registerForm");
const messageDiv = document.getElementById("message");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const password = form.password.value.trim();

  messageDiv.textContent = "";
  if (!name || !email || !password) {
    messageDiv.style.color = "red";
    messageDiv.textContent = "All fields are required.";
    return;
  }

  try {
    const res = await fetch("http://localhost:3000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await res.json();

    if (res.status === 201) {
      messageDiv.style.color = "lightgreen";
      messageDiv.textContent = data.message;
      form.reset();
      setTimeout(() => {
        window.location.href = "login.html";
      }, 2000);
    } else {
      messageDiv.style.color = "red";
      messageDiv.textContent = data.message || "Registration failed.";
    }
  } catch (err) {
    messageDiv.style.color = "red";
    messageDiv.textContent = "Server error. Try again later.";
  }
});

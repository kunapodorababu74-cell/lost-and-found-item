const form = document.getElementById("adminLoginForm");
const messageDiv = document.getElementById("message");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = form.email.value.trim();
  const password = form.password.value.trim();
  messageDiv.textContent = "";

  if (!email || !password) {
    messageDiv.textContent = "Email & Password required";
    return;
  }

  try {
    const res = await fetch("http://localhost:3000/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();

    if (res.ok) {
      localStorage.setItem("admin", JSON.stringify(data.admin));
      window.location.href = "admin-dashboard.html";
    } else {
      messageDiv.textContent = data.message || "Login failed";
    }
  } catch {
    messageDiv.textContent = "Server error. Try again later.";
  }
});

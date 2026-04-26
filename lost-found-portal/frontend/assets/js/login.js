const loginForm = document.getElementById("loginForm");
const messageDiv = document.getElementById("message");

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = loginForm.email.value.trim();
  const password = loginForm.password.value.trim();
  const remember = document.getElementById("remember").checked;

  // Clear previous message
  messageDiv.textContent = "";
  messageDiv.style.color = "";

  if (!email || !password) {
    messageDiv.style.color = "red";
    messageDiv.textContent = "Please fill in all fields.";
    return;
  }

  try {
    const response = await fetch("http://localhost:3000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (response.ok) {
      messageDiv.style.color = "lightgreen";
      messageDiv.textContent = data.message ?? "Login successful.";

      // Save user info in either localStorage or sessionStorage depending on "remember me"
      if (remember) {
        localStorage.setItem("user", JSON.stringify(data.user));
      } else {
        sessionStorage.setItem("user", JSON.stringify(data.user));
      }

      setTimeout(() => {
        window.location.href = "home.html";
      }, 1500);

    } else {
      // Show clear error message from backend or generic
      messageDiv.style.color = "red";
      messageDiv.textContent = data.message || "Login failed.";
    }
  } catch (error) {
    console.error("Login error:", error);
    messageDiv.style.color = "red";
    messageDiv.textContent = "Server error. Try again later.";
  }
});

// Forgot password alert
document.querySelector('.forgot-link').addEventListener('click', (e) => {
  e.preventDefault();
  alert("For password reset, please contact your admin or support team.");
});

const user = JSON.parse(localStorage.getItem("user"));
if (!user) {
  window.location.href = "login.html";
} else {
  document.getElementById("username").textContent = user.name;
}

// Since dashboard has no logout button, logout must be handled in home.html

const itemForm = document.getElementById("itemForm");

itemForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("itemName").value.trim();
  const description = document.getElementById("itemDesc").value.trim();
  const type = document.getElementById("itemType").value;
  const imageFile = document.getElementById("itemImage").files[0];

  if (!name || !description || !type) {
    alert("Please fill all required fields.");
    return;
  }

  const formData = new FormData();
  formData.append("name", name);
  formData.append("description", description);
  formData.append("type", type);
  formData.append("userId", user.id);
  if (imageFile) formData.append("image", imageFile);

  try {
    const res = await fetch("http://localhost:3000/api/items", {
      method: "POST",
      body: formData,
    });
    const data = await res.json();
    if (res.status === 201) {
      alert("Item added successfully!");
      itemForm.reset();
      // Optionally, redirect to home to view items or refresh state internally
      // window.location.href = "home.html";
    } else {
      alert(data.message || "Failed to add item.");
    }
  } catch {
    alert("Server error. Try again later.");
  }
});

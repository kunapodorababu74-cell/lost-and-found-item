// Redirect to login if no admin session
const admin = JSON.parse(localStorage.getItem("admin"));
if (!admin) {
  window.location.href = "admin-login.html";
}

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("admin");
  window.location.href = "admin-login.html";
});

// Load pending items
async function loadPendingItems() {
  const res = await fetch("http://localhost:3000/api/admin/pending-items");
  if (!res.ok) {
    alert("Failed to load items.");
    return;
  }
  const items = await res.json();
  renderPendingItems(items);
}

function renderPendingItems(items) {
  const tbody = document.querySelector("#pendingItemsTable tbody");
  tbody.innerHTML = "";

  items.forEach(item => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${item.name}</td>
      <td>${item.description}</td>
      <td>${item.type}</td>
      <td>${item.contact_number}</td>
      <td><input type="text" id="dept-${item.id}" placeholder="Department"/></td>
      <td><input type="text" id="class-${item.id}" placeholder="Class"/></td>
      <td><button onclick="assignItem(${item.id})">Assign</button></td>
    `;
    tbody.appendChild(tr);
  });
}

async function assignItem(itemId) {
  const department = document.getElementById(`dept-${itemId}`).value.trim();
  const className = document.getElementById(`class-${itemId}`).value.trim();

  if (!department || !className) {
    alert("Please enter both department and class to assign.");
    return;
  }

  try {
    const res = await fetch("http://localhost:3000/api/admin/assign-item", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemId, department, className }),
    });
    const data = await res.json();
    if (res.ok) {
      alert(data.message);
      loadPendingItems();
    } else {
      alert(data.message);
    }
  } catch (error) {
    alert("Server error. Try again.");
  }
}

loadPendingItems();

const API = "/api";
const token = localStorage.getItem("token");
const user = JSON.parse(localStorage.getItem("user") || '{}');
const role = user.role;
if (!token) {
  alert("Please login first");
  window.location.href = "login.html";
}

document.getElementById("info").innerText = "Role: " + role;

if (role === "user") {
  document.getElementById("userForm").style.display = "block";
  loadSchedules();
  loadMyReservations();
} else {
  loadAllReservations();
}

/* ======================
   LOAD SCHEDULES (USER)
====================== */
function loadSchedules() {
  fetch(API + "/schedules", {
    headers: { Authorization: "Bearer " + token }
  })
  .then(res => res.json())
  .then(data => {
    const select = document.getElementById("scheduleId");
    select.innerHTML = "";
    data.data.forEach(s => {
      const opt = document.createElement("option");
      opt.value = s.id;
      opt.text = `${s.doctor_name} - ${s.date} ${s.time}`;
      select.appendChild(opt);
    });
  });
}

/* ======================
   CREATE RESERVATION
====================== */
function createReservation() {
  fetch(API + "/reservations", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token
    },
    body: JSON.stringify({
      schedule_id: document.getElementById("scheduleId").value
    })
  })
  .then(res => res.json())
  .then(data => {
    alert(data.message);
    loadMyReservations();
  });
}

/* ======================
   LOAD USER RESERVATIONS
====================== */
function loadMyReservations() {
  fetch(API + "/reservations/my", {
    headers: { Authorization: "Bearer " + token }
  })
  .then(res => res.json())
  .then(data => renderTable(data.data));
}

/* ======================
   LOAD ALL (ADMIN)
====================== */
function loadAllReservations() {
  fetch(API + "/reservations", {
    headers: { Authorization: "Bearer " + token }
  })
  .then(res => res.json())
  .then(data => renderTable(data.data));
}

/* ======================
   RENDER TABLE
====================== */
function renderTable(list) {
  const body = document.getElementById("tableBody");
  body.innerHTML = "";

  list.forEach(r => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${r.id}</td>
      <td>${r.user_email || "-"}</td>
      <td>${r.doctor_name}</td>
      <td>${r.date}</td>
      <td>${r.time}</td>
      <td>${r.status}</td>
      <td>
        ${role === "user" && r.status === "active"
          ? `<button onclick="cancel(${r.id})">Cancel</button>`
          : "-"}
      </td>
    `;
    body.appendChild(tr);
  });
}

/* ======================
   CANCEL (USER)
====================== */
function cancel(id) {
  fetch(API + "/reservations/" + id, {
    method: "PUT",
    headers: { Authorization: "Bearer " + token }
  })
  .then(res => res.json())
  .then(data => {
    alert(data.message);
    loadMyReservations();
  });
}

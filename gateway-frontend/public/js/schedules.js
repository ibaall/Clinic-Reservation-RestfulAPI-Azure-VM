const API = "/api";
const token = localStorage.getItem("token");
const user = JSON.parse(localStorage.getItem("user") || '{}');
const role = user.role;

// Check authentication
if (!token) {
  alert("Silakan login terlebih dahulu");
  window.location.href = "/login.html";
}

// Load schedules on page load
loadSchedules();

/**
 * LOAD SCHEDULES - Public, no auth required
 */
async function loadSchedules() {
  try {
    // ✅ GET /api/schedules tidak perlu auth (public endpoint)
    const response = await fetch(API + "/schedules");
    const data = await response.json();
    
    if (data.data) {
      renderTable(data.data);
    } else {
      document.getElementById("tableBody").innerHTML = 
        '<tr><td colspan="6" style="text-align: center; color: #999; padding: 40px;">Tidak ada jadwal tersedia</td></tr>';
    }
  } catch (error) {
    console.error("Load schedules error:", error);
    document.getElementById("tableBody").innerHTML = 
      '<tr><td colspan="6" class="error-message">Gagal memuat jadwal. Silakan refresh halaman.</td></tr>';
  }
}

/**
 * CREATE SCHEDULE - Admin only
 */
async function createSchedule() {
  const doctor = document.getElementById("doctor").value.trim();
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const quota = document.getElementById("quota").value;

  // Validation
  if (!doctor || !date || !time || !quota) {
    alert("Harap isi semua field");
    return;
  }

  if (parseInt(quota) <= 0) {
    alert("Kuota harus lebih dari 0");
    return;
  }

  try {
    const response = await fetch(API + "/schedules", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token
      },
      body: JSON.stringify({
        doctor_name: doctor,
        date: date,
        time: time,
        quota: parseInt(quota)
      })
    });

    const data = await response.json();

    if (response.ok) {
      alert("✅ Jadwal berhasil dibuat!");
      
      // Clear form
      document.getElementById("doctor").value = "";
      document.getElementById("date").value = "";
      document.getElementById("time").value = "";
      document.getElementById("quota").value = "";
      
      // Reload table
      loadSchedules();
    } else {
      alert("❌ " + (data.message || "Gagal membuat jadwal"));
    }
  } catch (error) {
    alert("Terjadi kesalahan koneksi");
    console.error("Create schedule error:", error);
  }
}

/**
 * DELETE SCHEDULE - Admin only
 */
async function remove(id) {
  if (!confirm("Hapus jadwal ini?")) return;

  try {
    const response = await fetch(API + "/schedules/" + id, {
      method: "DELETE",
      headers: {
        "Authorization": "Bearer " + token
      }
    });

    const data = await response.json();

    if (response.ok) {
      alert("Jadwal berhasil dihapus");
      loadSchedules();
    } else {
      alert(data.message || "Gagal menghapus jadwal");
    }
  } catch (error) {
    alert("Terjadi kesalahan koneksi");
    console.error("Delete schedule error:", error);
  }
}

/**
 * RENDER TABLE
 */
function renderTable(list) {
  const body = document.getElementById("tableBody");
  
  if (!list || list.length === 0) {
    body.innerHTML = '<tr><td colspan="6" style="text-align: center; color: #999; padding: 40px;">Belum ada jadwal tersedia</td></tr>';
    return;
  }

  body.innerHTML = "";

  list.forEach(s => {
    const tr = document.createElement("tr");
    
    // Format date
    const dateFormatted = formatDate(s.date);
    
    // Status badge
    const availableClass = s.available > 0 ? 'badge-success' : 'badge-danger';
    const availableText = s.available > 0 ? 'Tersedia' : 'Penuh';
    
    tr.innerHTML = `
      <td><strong>${s.doctor_name}</strong></td>
      <td>${dateFormatted}</td>
      <td>${s.time}</td>
      <td>${s.quota}</td>
      <td>
        <span class="badge ${availableClass}">
          ${s.available}
        </span>
      </td>
      <td>
        ${role === "admin"
          ? `<button class="btn-danger" onclick="remove(${s.id})">Hapus</button>`
          : (s.available > 0 
              ? `<span style="color: #28a745;">✓ Bisa dipesan</span>`
              : `<span style="color: #dc3545;">✗ Penuh</span>`)
        }
      </td>
    `;
    body.appendChild(tr);
  });
}

/**
 * HELPER: Format date to Indonesian
 */
function formatDate(dateString) {
  const date = new Date(dateString);
  const options = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  };
  return date.toLocaleDateString('id-ID', options);
}
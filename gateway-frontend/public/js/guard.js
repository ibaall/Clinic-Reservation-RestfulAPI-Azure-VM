const token = localStorage.getItem("token");

if (!token) {
  alert("Please login first");
  location.href = "/login.html";
}

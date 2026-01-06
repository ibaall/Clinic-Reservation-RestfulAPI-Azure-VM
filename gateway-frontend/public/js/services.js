function load() {
    fetch("/api/services", {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token")
      }
    })
    .then(r => r.json())
    .then(d => out.innerText = JSON.stringify(d, null, 2));
  }
  
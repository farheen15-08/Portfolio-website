document.getElementById("form").addEventListener("submit", async e => {
  e.preventDefault();
  const res = await fetch("/contact", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      message: document.getElementById("message").value
    })
  });
  const data = await res.json();
  document.getElementById("result").innerText = data.status;
  e.target.reset();
});

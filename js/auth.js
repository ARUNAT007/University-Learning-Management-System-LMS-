document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const errorMsg = document.getElementById("errorMsg");
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault(); 
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    if (username === "" || password === "") {
      errorMsg.textContent = "All fields are required!";
      errorMsg.style.color = "red";
      return;
    }
    alert("Login Succesful!");
    window.location.href = "dashboard.html";
  });
});
function toggleMenu() {
  document.getElementById("menu").classList.toggle("active");
}

// yeh loging or logout ke liye start hua hai yaha se or uper ka code navbar ko responsive karne ke liye hai 

document.addEventListener("DOMContentLoaded", function () {
  let isLoggedIn = localStorage.getItem("loggedIn");

  if (isLoggedIn === "true") {
    document.getElementById("login-link").style.display = "none";
    document.getElementById("logout-link").style.display = "inline-block";
  }

  document.getElementById("logout-link").addEventListener("click", function () {
    localStorage.removeItem("loggedIn");
    Swal.fire("Logout Successful!", "You are now logged out!", "success")
      .then(() => window.location.href = "index.html");
  });
});

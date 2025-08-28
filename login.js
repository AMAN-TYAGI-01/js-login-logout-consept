// Signup
function handleSignup(event) {
  event.preventDefault();
  let email = document.getElementById("signupEmail").value;
  let password = document.getElementById("signupPassword").value;

  // Save user in localStorage
  localStorage.setItem("userEmail", email);
  localStorage.setItem("userPassword", password);

  Swal.fire("Signup Successful!", "Now login with your credentials", "success")
    .then(() => window.location.href = "login.html");
}

// Login
function handleLogin(event) {
  event.preventDefault();
  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;

  let savedEmail = localStorage.getItem("userEmail");
  let savedPassword = localStorage.getItem("userPassword");

  if (email === savedEmail && password === savedPassword) {
    localStorage.setItem("loggedIn", "true");
    Swal.fire("Login Successful!", "Welcome to FlyNow!", "success")
      .then(() => window.location.href = "index.html");
  } else {
    Swal.fire("Login Failed!", "Invalid email or password", "error");
  }
}

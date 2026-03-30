let users = [];

function showSignup() {
  document.getElementById("loginForm").classList.remove("active");
  document.getElementById("signupForm").classList.add("active");
}

function showLogin() {
  document.getElementById("signupForm").classList.remove("active");
  document.getElementById("loginForm").classList.add("active");
}

function signup() {
  let email = document.getElementById("signupEmail").value;
  let password = document.getElementById("signupPassword").value;
  users.push({ email, password });
  alert("Account created!");
  showLogin();
}

function login() {
  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;

  let user = users.find(u => u.email === email && u.password === password);

  if (user) {
    document.querySelector(".main").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
  } else {
    alert("Invalid login");
  }
}

function logout() {
  document.getElementById("dashboard").style.display = "none";
  document.querySelector(".main").style.display = "flex";
}

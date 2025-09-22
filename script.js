class User {
  constructor(firstname, lastname, email, password) {
    this.firstname = firstname;
    this.lastname = lastname;
    this.email = email;
    this.password = password;
  }
}

// Show login card
function showLogin() {
  document.getElementById("signupCard").style.display = "none";
  document.getElementById("loginCard").style.display = "flex";
}

// Show signup card
function showSignup() {
  document.getElementById("loginCard").style.display = "none";
  document.getElementById("signupCard").style.display = "flex";
}

// Signup Function
function userSignUp(event) {
  event.preventDefault();

  let firstname = document.getElementById("firstname").value;
  let lastname = document.getElementById("lastname").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];

  // Check if email already exists
  for (let i = 0; i < users.length; i++) {
    if (users[i].email === email) {
      document.getElementById("signupMessage").innerHTML = "⚠️ Email already registered!";
      return;
    }
  }

  let newUser = new User(firstname, lastname, email, password);
  users.push(newUser);

  localStorage.setItem("users", JSON.stringify(users));

  document.getElementById("signupForm").reset();
  document.getElementById("signupMessage").innerHTML = "✅ Signup successful! Now log in.";

  // Switch to login after successful signup
  showLogin();
}

// Login Function
function userLogin(event) {
  event.preventDefault();

  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];

  let found = false;

  for (let i = 0; i < users.length; i++) {
    if (users[i].email === email && users[i].password === password) {
      found = true;
      break;
    }
  }

  if (found) {
    document.getElementById("loginMessage").innerHTML = "✅ Login successful!";
  } else {
    document.getElementById("loginMessage").innerHTML = "❌ Wrong email or password!";
  }

  document.getElementById("loginForm").reset();
}

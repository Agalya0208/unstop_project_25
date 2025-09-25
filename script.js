const form = document.getElementById("loginForm");
const errorMsg = document.getElementById("errorMsg");
const loginSection = document.getElementById("login-section");
const dashboardSection = document.getElementById("dashboard-section");
const logoutBtn = document.getElementById("logoutBtn");

// Check if user is already logged in
const existingUser = JSON.parse(localStorage.getItem("user"));
if (existingUser) {
  loginSection.style.display = "none";
  dashboardSection.style.display = "block";
  document.getElementById("userName").textContent = existingUser.username;
  document.getElementById("userEmail").textContent = existingUser.email;
  document.getElementById("userGender").textContent = existingUser.gender;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  // Validation
  if (username !== "emilys") {
    errorMsg.textContent = "Username must be 'emilys'.";
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    errorMsg.textContent = "Enter a valid email address.";
    return;
  }

  if (password.length < 8) {
    errorMsg.textContent = "Password must be at least 8 characters.";
    return;
  }

  // API Call
  try {
    const res = await fetch("https://dummyjson.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username,
        password,
        email,
        expiresInMins: 30
      })
    });

    const data = await res.json();

    if (res.ok) {
      // Save custom user data
      const userData = {
        username: "Michael Dam",
        email: "example@gmail.com",
        gender: "Female"
      };
      localStorage.setItem("user", JSON.stringify(userData));

      // Show dashboard
      loginSection.style.display = "none";
      dashboardSection.style.display = "block";

      document.getElementById("userName").textContent = userData.username;
      document.getElementById("userEmail").textContent = userData.email;
      document.getElementById("userGender").textContent = userData.gender;

    } else {
      errorMsg.textContent = data.message || "Login failed.";
    }

  } catch (err) {
    errorMsg.textContent = "Something went wrong. Try again!";
  }
});

// Logout functionality
logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("user");
  dashboardSection.style.display = "none";
  loginSection.style.display = "block";
});

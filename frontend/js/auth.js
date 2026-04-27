import { api } from "./api.js";

// ── Tiny UI helpers ──
function showMessage(el, text, type) {
  el.textContent = text;
  el.className = `message ${type} show`;
}

function setLoading(btn, loading) {
  btn.disabled = loading;
  btn.textContent = loading ? "Please wait…" : btn.dataset.label;
}

// ── Login page ──
const loginForm = document.getElementById("login-form");
if (loginForm) {
  const msg = document.getElementById("message");
  const btn = document.getElementById("submit-btn");

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    setLoading(btn, true);

    const email    = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    try {
      const data = await api.login(email, password);

      // Save the JWT token and basic user info in localStorage
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      showMessage(msg, "Login successful! Redirecting…", "success");
      setTimeout(() => (window.location.href = "dashboard.html"), 800);
    } catch (err) {
      showMessage(msg, err.message, "error");
      setLoading(btn, false);
    }
  });
}

// ── Register page ──
const registerForm = document.getElementById("register-form");
if (registerForm) {
  const msg = document.getElementById("message");
  const btn = document.getElementById("submit-btn");

  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    setLoading(btn, true);

    const userName = document.getElementById("userName").value.trim();
    const email    = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    try {
      await api.register(userName, email, password);
      showMessage(msg, "Account created! Redirecting to login…", "success");
      setTimeout(() => (window.location.href = "index.html"), 1200);
    } catch (err) {
      showMessage(msg, err.message, "error");
      setLoading(btn, false);
    }
  });
}

import { api } from "./api.js";

// Redirect to login if there's no token saved
const token = localStorage.getItem("token");
const userRaw = localStorage.getItem("user");

if (!token || !userRaw) {
  window.location.href = "index.html";
}

const user = JSON.parse(userRaw);

// ── Populate the page with the stored user info ──
document.getElementById("avatar-letter").textContent =
  user.userName.charAt(0).toUpperCase();
document.getElementById("user-name").textContent = user.userName;
document.getElementById("user-email").textContent = user.email;
document.getElementById("info-username").textContent = user.userName;
document.getElementById("info-email").textContent = user.email;
document.getElementById("info-id").textContent = user.id;
const joinDate = user.createdAt ? new Date(user.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) : "—";
document.getElementById("info-joined").textContent = joinDate;

// ── Logout button ──
document.getElementById("logout-btn").addEventListener("click", async () => {
  try {
    await api.logout(user.email);
  } catch (_) {
    // Even if the server call fails, we still clear local state
  } finally {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "index.html";
  }
});

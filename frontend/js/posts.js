import { api } from "./api.js";

const form = document.getElementById("post-form");
const titleInput = document.getElementById("post-title");
const contentInput = document.getElementById("post-content");
const submitBtn = document.getElementById("post-submit-btn");
const formMsg = document.getElementById("post-form-message");
const postsList = document.getElementById("posts-list");
const postsMsg = document.getElementById("posts-message");

// Tracks which post is being edited (null = create mode)
let editingId = null;

// Load and render all posts
async function loadPosts() {
  postsList.innerHTML = "<p class='posts-loading'>Loading…</p>";
  try {
    const data = await api.getPosts();
    renderPosts(data.posts);
  } catch (err) {
    postsList.innerHTML = `<p class='posts-empty'>Failed to load posts: ${err.message}</p>`;
  }
}

function renderPosts(posts) {
  if (posts.length === 0) {
    postsList.innerHTML =
      "<p class='posts-empty'>No posts yet. Create one above!</p>";
    return;
  }

  postsList.innerHTML = posts
    .map(
      (p) => `
    <div class="post-card" data-id="${p.id}">
      <div class="post-info">
        <span class="post-name">${p.title}</span>
        <span class="post-age">by ${p.author}</span>
      </div>
      <p class="post-desc">${p.content}</p>
      <div class="post-actions">
        <button class="btn-small btn-edit" data-id="${p.id}" data-title="${p.title}" data-content="${p.content}">Edit</button>
        <button class="btn-small btn-delete" data-id="${p.id}">Delete</button>
      </div>
    </div>
  `,
    )
    .join("");

  // Attach delete listeners
  postsList.querySelectorAll(".btn-delete").forEach((btn) => {
    btn.addEventListener("click", handleDelete);
  });

  // Attach edit listeners
  postsList.querySelectorAll(".btn-edit").forEach((btn) => {
    btn.addEventListener("click", handleEditClick);
  });
}

// Create or Update
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = titleInput.value.trim();
  const content = contentInput.value.trim();
  const author = JSON.parse(localStorage.getItem("user")).id;

  submitBtn.disabled = true;
  formMsg.className = "message";
  formMsg.textContent = "";

  try {
    if (editingId) {
      await api.updatePost(editingId, title, content);
      showFormMsg("Post updated!", "success");
      cancelEdit();
    } else {
      await api.createPost(title, content, author);
      showFormMsg("Post created!", "success");
      form.reset();
    }
    await loadPosts();
  } catch (err) {
    showFormMsg(err.message, "error");
  } finally {
    submitBtn.disabled = false;
  }
});

// Delete
async function handleDelete(e) {
  const id = e.target.dataset.id;
  e.target.textContent = "…";
  e.target.disabled = true;
  try {
    await api.deletePost(id);
    await loadPosts();
  } catch (err) {
    alert("Delete failed: " + err.message);
  }
}

// Switch form into edit mode
function handleEditClick(e) {
  const btn = e.target;
  editingId = btn.dataset.id;
  titleInput.value = btn.dataset.title;
  contentInput.value = btn.dataset.content;

  submitBtn.textContent = "Save changes";
  submitBtn.dataset.label = "Save changes";
  document.getElementById("cancel-edit-btn").style.display = "inline-block";
  document.getElementById("form-title").textContent = "Edit post";
  titleInput.focus();
  // Scroll to form
  form.scrollIntoView({ behavior: "smooth" });
}

// Cancel edit, go back to create mode
function cancelEdit() {
  editingId = null;
  form.reset();
  submitBtn.textContent = "Add post";
  submitBtn.dataset.label = "Add post";
  document.getElementById("cancel-edit-btn").style.display = "none";
  document.getElementById("form-title").textContent = "New post";
}

document
  .getElementById("cancel-edit-btn")
  .addEventListener("click", cancelEdit);

function showFormMsg(text, type) {
  formMsg.textContent = text;
  formMsg.className = `message ${type} show`;
}

loadPosts();

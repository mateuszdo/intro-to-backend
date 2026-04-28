// Base URL of your Express backend
const BASE_URL = "http://localhost:4000/api";

// send a POST request and return parsed JSON
async function post(endpoint, body) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await response.json();

  // If the server returned a non-2xx status, throw so callers can catch it
  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}

// send a GET request and return parsed JSON
async function get(endpoint) {
  const response = await fetch(`${BASE_URL}${endpoint}`);
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Something went wrong");
  return data;
}

// send a PATCH request and return parsed JSON
async function patch(endpoint, body) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Something went wrong");
  return data;
}

// send a DELETE request and return parsed JSON
async function del(endpoint) {
  const response = await fetch(`${BASE_URL}${endpoint}`, { method: "DELETE" });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Something went wrong");
  return data;
}

// Auth API calls
export const api = {
  register(userName, email, password) {
    return post("/users/register", { userName, email, password });
  },

  login(email, password) {
    return post("/users/login", { email, password });
  },

  logout(email) {
    return post("/users/logout", { email });
  },

  // Posts API calls
  getPosts() {
    return get("/posts");
  },

  createPost(title, content, author) {
    return post("/posts/create", { title, content, author });
  },

  updatePost(id, title, content, author) {
    return patch(`/posts/update/${id}`, { title, content });
  },

  deletePost(id) {
    return del(`/posts/delete/${id}`);
  },
};

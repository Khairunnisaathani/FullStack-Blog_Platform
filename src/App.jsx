import { useEffect, useState } from "react";

import {
BrowserRouter,
Routes,
Route,
Link,
Navigate,
useParams,
useNavigate,
} from "react-router-dom";

import "./index.css";

const API_URL = "http://localhost:5001/api/posts";
const AUTH_URL = "http://localhost:5001/api/auth";
const UPLOAD_URL = "http://localhost:5001/api/upload";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

// ================= NAVBAR =================

function Navbar({ user, onLogout }) {
return (
<header className="navbar">
<Link to="/" className="logo">
BlogSpace<span>.</span>
</Link>

  <nav>
    <Link to="/">Home</Link>
    <a href="/#about">About</a>

    {user ? (
      <>
        {user.role === "admin" && (
          <Link to="/admin">Admin Dashboard</Link>
        )}

        <span>
          Hi, {user.name} ({user.role || "user"})
        </span>

        <button onClick={onLogout}>Logout</button>
      </>
    ) : (
      <>
        <Link to="/login">Login</Link>
        <Link to="/signup">Signup</Link>
      </>
    )}
  </nav>
</header>

);
}

// ================= FOOTER =================

function Footer() {
return (
<footer id="about">
<h3>BlogSpace.</h3>
<p>Ideas, stories and knowledge in one place.</p>
<p>© 2026 BlogSpace. All rights reserved.</p>
</footer>
);
}

// ================= AUTHENTICATION =================

function AuthForm({ type, onLogin }) {
const isSignup = type === "signup";

const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [error, setError] = useState("");
const [loading, setLoading] = useState(false);

const navigate = useNavigate();

const handleSubmit = async (event) => {
event.preventDefault();
setError("");
setLoading(true);

try {
  const response = await fetch(
    `${AUTH_URL}/${isSignup ? "signup" : "login"}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(
        isSignup ? { name, email, password } : { email, password }
      ),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Authentication failed");
  }

  if (isSignup) {
    alert("Account created successfully! Please login.");
    navigate("/login");
  } else {
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    onLogin(data.user);
    navigate(data.user.role === "admin" ? "/admin" : "/");
  }
} catch (err) {
  setError(err.message);
} finally {
  setLoading(false);
}

};

return (
<main className="container">
<form className="blog-form" onSubmit={handleSubmit}>
<h2>{isSignup ? "Create Account" : "Login to BlogSpace"}</h2>

    {isSignup && (
      <input
        type="text"
        placeholder="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
    )}

    <input
      type="email"
      placeholder="Email Address"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      required
    />

    <input
      type="password"
      placeholder="Password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      minLength={6}
      required
    />

    {error && <p className="error">{error}</p>}

    <button type="submit" disabled={loading}>
      {loading ? "Please wait..." : isSignup ? "Signup" : "Login"}
    </button>

    <p>
      {isSignup ? "Already have an account? " : "New user? "}
      <Link to={isSignup ? "/login" : "/signup"}>
        {isSignup ? "Login" : "Create an account"}
      </Link>
    </p>
  </form>
</main>

);
}

// ================= ADMIN ROUTE PROTECTION =================

function AdminRoute({ user, children }) {
if (!user) return <Navigate to="/login" replace />;

if (user.role !== "admin") return <Navigate to="/" replace />;

return children;
}

// ================= BLOG FORM =================

function BlogForm({ existingBlog, onSave, onCancel, token }) {
const [form, setForm] = useState({
title: existingBlog?.title || "",
category: existingBlog?.category || "",
author: existingBlog?.author || "",
date: existingBlog?.date || new Date().toISOString().slice(0, 10),
image: existingBlog?.image || "",
description: existingBlog?.description || "",
content: existingBlog?.content || "",
});

const [selectedImage, setSelectedImage] = useState(null);
const [imagePreview, setImagePreview] = useState(existingBlog?.image || "");
const [saving, setSaving] = useState(false);
const [error, setError] = useState("");

const handleChange = (event) => {
setForm({ ...form, [event.target.name]: event.target.value });
};

const handleImageChange = (event) => {
const file = event.target.files?.[0];
if (!file) return;

if (!ALLOWED_TYPES.includes(file.type)) {
  setError("Select a JPG, JPEG, PNG or WEBP image.");
  event.target.value = "";
  return;
}

if (file.size > MAX_IMAGE_SIZE) {
  setError("Image size must not exceed 5 MB.");
  event.target.value = "";
  return;
}

setError("");
setSelectedImage(file);
setImagePreview(URL.createObjectURL(file));

};

const uploadImage = async () => {
if (!selectedImage) return form.image;

const imageData = new FormData();
imageData.append("image", selectedImage);

const response = await fetch(UPLOAD_URL, {
  method: "POST",
  headers: { Authorization: `Bearer ${token}` },
  body: imageData,
});

const data = await response.json();

if (!response.ok) {
  throw new Error(data.message || "Image upload failed");
}

if (!data.imageUrl) {
  throw new Error("Cloudinary did not return an image URL.");
}

return data.imageUrl;

};

const handleSubmit = async (event) => {
event.preventDefault();
setSaving(true);
setError("");

try {
  const imageURL = await uploadImage();
  const blogData = { ...form, image: imageURL };

  const response = await fetch(
    existingBlog ? `${API_URL}/${existingBlog._id}` : API_URL,
    {
      method: existingBlog ? "PUT" : "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(blogData),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to save article");
  }

  await onSave();
} catch (err) {
  setError(err.message);
} finally {
  setSaving(false);
}

};

return (
<form onSubmit={handleSubmit} className="blog-form">
<h2>{existingBlog ? "Edit Article" : "Create New Article"}</h2>

  <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
  <input name="category" placeholder="Category" value={form.category} onChange={handleChange} required />
  <input name="author" placeholder="Author" value={form.author} onChange={handleChange} required />
  <input name="date" type="date" value={form.date} onChange={handleChange} />

  <label htmlFor="blogImage">Upload Blog Image</label>
  <input
    id="blogImage"
    type="file"
    accept="image/jpeg,image/png,image/webp"
    onChange={handleImageChange}
  />

  <small>JPG, JPEG, PNG and WEBP. Maximum size: 5 MB.</small>

  {imagePreview && (
    <div className="image-preview">
      <p>Image Preview:</p>
      <img
        src={imagePreview}
        alt="Blog preview"
        style={{ width: "200px", maxWidth: "100%", height: "auto", borderRadius: "8px" }}
      />
      <button
        type="button"
        onClick={() => {
          setSelectedImage(null);
          setImagePreview("");
          setForm({ ...form, image: "" });
          const input = document.getElementById("blogImage");
          if (input) input.value = "";
        }}
      >
        Remove Image
      </button>
    </div>
  )}

  <textarea name="description" placeholder="Short description" value={form.description} onChange={handleChange} required />
  <textarea name="content" placeholder="Full article content" value={form.content} onChange={handleChange} required />

  {error && <p className="error">{error}</p>}

  <button type="submit" disabled={saving}>
    {saving ? "Saving..." : "Save Article"}
  </button>

  <button type="button" onClick={onCancel} disabled={saving}>
    Cancel
  </button>
</form>

);
}

// ================= ARTICLE LIST =================

function Home({ user, token, adminMode = false }) {
const isAdmin = user?.role === "admin";

const [blogs, setBlogs] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
const [search, setSearch] = useState("");
const [debouncedSearch, setDebouncedSearch] = useState("");
const [category, setCategory] = useState("");
const [page, setPage] = useState(1);
const [totalPages, setTotalPages] = useState(1);
const [totalPosts, setTotalPosts] = useState(0);
const [refresh, setRefresh] = useState(0);
const [showForm, setShowForm] = useState(false);
const [editingBlog, setEditingBlog] = useState(null);

const navigate = useNavigate();

useEffect(() => {
const timer = setTimeout(() => {
setDebouncedSearch(search.trim());
setPage(1);
}, 400);

return () => clearTimeout(timer);

}, [search]);

useEffect(() => {
const controller = new AbortController();

const loadBlogs = async () => {
  try {
    setLoading(true);
    setError("");

    const params = new URLSearchParams({
      search: debouncedSearch,
      category: category.trim(),
      page: String(page),
      limit: "5",
    });

    const response = await fetch(`${API_URL}?${params}`, {
      signal: controller.signal,
    });

    if (!response.ok) throw new Error("Unable to load articles");

    const data = await response.json();

    setBlogs(Array.isArray(data.posts) ? data.posts : []);
    setTotalPages(data.totalPages || 1);
    setTotalPosts(data.totalPosts || 0);
  } catch (err) {
    if (err.name !== "AbortError") setError(err.message);
  } finally {
    if (!controller.signal.aborted) setLoading(false);
  }
};

loadBlogs();
return () => controller.abort();

}, [debouncedSearch, category, page, refresh]);

const handleDelete = async (id) => {
if (!isAdmin) return;

if (!window.confirm("Are you sure you want to delete this article?")) return;

try {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });

  const data = await response.json();

  if (!response.ok) throw new Error(data.message || "Unable to delete article");

  setRefresh((value) => value + 1);
} catch (err) {
  alert(err.message);
}

};

const handleSave = async () => {
setShowForm(false);
setEditingBlog(null);
setPage(1);
setRefresh((value) => value + 1);
};

const openForm = () => {
if (!user) {
navigate("/login");
return;
}

if (!isAdmin) {
  alert("Only administrators can create articles.");
  return;
}

setEditingBlog(null);
setShowForm(true);

};

return (
<>
{!adminMode && (
<section className="hero">
<p className="eyebrow">WELCOME TO BLOGSPACE</p>
<h1>Ideas worth <span>sharing.</span></h1>
<p>Discover stories, learn something new and explore technology.</p>
<a href="#blogs" className="hero-button">Explore Articles</a>
</section>
)}

  <main className="container" id="blogs">
    <div className="section-heading">
      <div>
        <p className="eyebrow">{adminMode ? "ADMINISTRATION" : "OUR LATEST STORIES"}</p>
        <h2>{adminMode ? "Manage Articles" : "Explore Articles"}</h2>
      </div>
      <span>{totalPosts} Articles</span>
    </div>

    {adminMode && (
      <p>Welcome, {user.name}. You can manage BlogSpace articles here.</p>
    )}

    {isAdmin && (
      <button onClick={openForm}>+ Create New Article</button>
    )}

    {isAdmin && (showForm || editingBlog) && (
      <BlogForm
        existingBlog={editingBlog}
        token={token}
        onSave={handleSave}
        onCancel={() => {
          setShowForm(false);
          setEditingBlog(null);
        }}
      />
    )}

    <input
      className="search-input"
      type="search"
      placeholder="Search articles by title, category, author..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />

    <div className="categories">
      <button
        className={category === "" ? "category active" : "category"}
        onClick={() => {
          setCategory("");
          setPage(1);
        }}
      >
        All
      </button>

      <input
        type="text"
        placeholder="Filter by category..."
        value={category}
        onChange={(e) => {
          setCategory(e.target.value);
          setPage(1);
        }}
      />
    </div>

    {loading && <p className="message">Loading articles...</p>}
    {error && <p className="error">{error}</p>}

    {!loading && !error && (
      <div className="blog-grid">
        {blogs.map((blog) => (
          <article className="blog-card" key={blog._id}>
            <Link to={`/blog/${blog._id}`}>
              {blog.image && <img src={blog.image} alt={blog.title} />}
            </Link>

            <div className="card-content">
              <span className="tag">{blog.category}</span>
              <h3><Link to={`/blog/${blog._id}`}>{blog.title}</Link></h3>
              <p>{blog.description}</p>

              <div className="card-bottom">
                <span>{blog.author}</span>
                <Link to={`/blog/${blog._id}`} className="read-more">Read More →</Link>
              </div>

              {isAdmin && (
                <>
                  <button onClick={() => {
                    setShowForm(false);
                    setEditingBlog(blog);
                  }}>
                    Edit
                  </button>
                  <button onClick={() => handleDelete(blog._id)}>Delete</button>
                </>
              )}
            </div>
          </article>
        ))}
      </div>
    )}

    {!loading && !error && blogs.length === 0 && (
      <p className="message">No articles found.</p>
    )}

    {!loading && !error && totalPages > 1 && (
      <div className="pagination">
        <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
          Previous
        </button>

        {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => (
          <button
            key={number}
            className={page === number ? "active" : ""}
            onClick={() => setPage(number)}
          >
            {number}
          </button>
        ))}

        <button disabled={page === totalPages} onClick={() => setPage((p) => p + 1)}>
          Next
        </button>
      </div>
    )}
  </main>
</>

);
}

// ================= BLOG DETAILS =================

function BlogDetails() {
const { id } = useParams();
const [blog, setBlog] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

useEffect(() => {
const controller = new AbortController();

const loadBlog = async () => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      signal: controller.signal,
    });

    const data = await response.json();

    if (!response.ok) throw new Error(data.message || "Article not found");

    setBlog(data);
  } catch (err) {
    if (err.name !== "AbortError") setError(err.message);
  } finally {
    if (!controller.signal.aborted) setLoading(false);
  }
};

loadBlog();
return () => controller.abort();

}, [id]);

if (loading) return <p className="message">Loading article...</p>;

if (error || !blog) {
return (
<main className="container not-found">
<h2>Article Not Found</h2>
<Link to="/" className="back-button">Back to Home</Link>
</main>
);
}

return (
<main className="article-container">
<Link to="/" className="back-link">← Back to Articles</Link>
<span className="tag">{blog.category}</span>
<h1>{blog.title}</h1>

  <p className="article-meta">By {blog.author} · {blog.date}</p>

  {blog.image && (
    <img className="article-image" src={blog.image} alt={blog.title} />
  )}

  <p className="article-description">{blog.description}</p>
  <div className="article-content">{blog.content}</div>
</main>

);
}

// ================= MAIN APP =================

function App() {
const [user, setUser] = useState(() => {
try {
return JSON.parse(localStorage.getItem("user")) || null;
} catch {
return null;
}
});

const [token, setToken] = useState(() => localStorage.getItem("token") || "");

const handleLogin = (userData) => {
setUser(userData);
setToken(localStorage.getItem("token") || "");
};

const handleLogout = () => {
localStorage.removeItem("token");
localStorage.removeItem("user");
setUser(null);
setToken("");
};

return (
<BrowserRouter>
<Navbar user={user} onLogout={handleLogout} />

  <Routes>
    <Route path="/" element={<Home user={user} token={token} />} />

    <Route
      path="/admin"
      element={
        <AdminRoute user={user}>
          <Home user={user} token={token} adminMode />
        </AdminRoute>
      }
    />

    <Route path="/login" element={<AuthForm type="login" onLogin={handleLogin} />} />

    <Route path="/signup" element={<AuthForm type="signup" onLogin={handleLogin} />} />

    <Route path="/blog/:id" element={<BlogDetails />} />

    <Route
      path="*"
      element={
        <main className="container not-found">
          <h2>Page Not Found</h2>
          <Link to="/">Go Home</Link>
        </main>
      }
    />
  </Routes>

  <Footer />
</BrowserRouter>

);
}

export default App;
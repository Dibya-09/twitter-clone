 import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api.js";

export default function Home() {
  const [me, setMe] = useState(null);
  const [posts, setPosts] = useState([]);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/login");
  };

  // one place to handle failed requests
  const handleError = (err) => {
    if (err.response?.status === 401) return logout(); // token no longer valid
    setError(err.response?.data?.error || "Something went wrong");
  };

  const loadFeed = async () => {
    try {
      const { data } = await api.get("/posts");
      setPosts(data);
    } catch (err) {
      handleError(err);
    }
  };

  // runs once, when the page first appears
  useEffect(() => {
    const load = async () => {
      try {
        const [meRes, feedRes] = await Promise.all([
          api.get("/auth/me"),
          api.get("/posts"),
        ]);
        setMe(meRes.data);
        setPosts(feedRes.data);
      } catch (err) {
        handleError(err);
      }
    };
    load();
  }, []);

  const handlePost = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/posts", { text });
      setText("");
      loadFeed();
    } catch (err) {
      handleError(err);
    }
  };

  const handleLike = async (id) => {
    try {
      const { data } = await api.post(`/posts/${id}/like`);
      // update just this post on screen, without reloading everything
      setPosts(
        posts.map((p) =>
          p._id !== id
            ? p
            : {
                ...p,
                likes: data.liked
                  ? [...p.likes, me.id]
                  : p.likes.filter((l) => l !== me.id),
              }
        )
      );
    } catch (err) {
      handleError(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/posts/${id}`);
      setPosts(posts.filter((p) => p._id !== id));
    } catch (err) {
      handleError(err);
    }
  };

  if (!me) return <div className="container wide">Loading...</div>;

  return (
    <div className="container wide">
      <div className="topbar">
        <h2>Hi, {me.username}</h2>
        <button className="small" onClick={logout}>Log out</button>
      </div>

      <form onSubmit={handlePost}>
        <textarea
          placeholder="What's happening?"
          maxLength={280}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="topbar">
          <span className="muted">{text.length}/280</span>
          <button type="submit" disabled={text.trim() === ""}>Post</button>
        </div>
      </form>

      {error && <p className="error">{error}</p>}

      {posts.length === 0 && <p className="muted">No posts yet. Write the first one!</p>}

      {posts.map((p) => (
        <div className="post" key={p._id}>
          <strong>{p.author.fullName}</strong>{" "}
          <span className="muted">@{p.author.username}</span>
          <p>{p.text}</p>
          <div className="topbar">
            <span className="muted">{new Date(p.createdAt).toLocaleString()}</span>
            <span>
              <button className="small" onClick={() => handleLike(p._id)}>
                {p.likes.includes(me.id) ? "♥" : "♡"} {p.likes.length}
              </button>{" "}
              {p.author._id === me.id && (
                <button className="small danger" onClick={() => handleDelete(p._id)}>
                  Delete
                </button>
              )}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
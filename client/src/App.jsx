import { useEffect, useState } from "react";

const App = () => {
  const [data, setData] = useState([]);
  const [hello, setHello] = useState(true);
  const [pg, setPg] = useState(1);

  const LIMIT = 6;

  // Load data
  useEffect(() => {
    setHello(true);
    const timer = setTimeout(() => {
      fetch("https://jsonplaceholder.typicode.com/posts")
        .then(r => r.json())
        .then(res => {
          setData(res);
          setHello(false);
        });
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  // Page slice
  const start = (pg - 1) * LIMIT;
  const visible = data.slice(start, start + LIMIT);
  const total = Math.ceil(data.length / LIMIT);

  // Delete card
  const deletePost = (pid) => {
    const filtered = data.filter(x => x.id !== pid);
    setData(filtered);
  };

  if (hello) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "30px" }}>
        Loading...
      </h2>
    );
  }

  return (
    <div style={{ padding: "25px" }}>
      <h1 style={{ marginBottom: "20px" }}>Posts</h1>

      {/* Cards */}
      <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "18px"
      }}>
        {visible.map(post => (
          <div
            key={post.id}
            style={{
              flex: "0 0 30%",
              border: "1px solid #ccc",
              padding: "15px",
              borderRadius: "10px",
              position: "relative",
              background: "#fafafa"
            }}>
            
            <button
              onClick={() => deletePost(post.id)}
              style={{
                position: "absolute",
                top: "6px",
                right: "6px",
                border: "none",
                background: "#e63946",
                color: "#fff",
                padding: "3px 7px",
                borderRadius: "50%",
                cursor: "pointer",
                fontSize: "12px"
              }}
            >
              ×
            </button>

            <h4 style={{ marginBottom: "8px" }}>
              {post.title.substring(0, 22)}...
            </h4>
            <p style={{ fontSize: "14px", color: "#444" }}>
              {post.body.substring(0, 65)}...
            </p>
          </div>
        ))}
      </div>

   
      <div style={{ textAlign: "center", marginTop: "25px" }}>
        <button
          disabled={pg === 1}
          onClick={() => setPg(pg - 1)}
          style={{ margin: "0 6px" }}
        >
          Prev
        </button>

        {Array.from({ length: total }).map((_, idx) => (
          <button
            key={idx}
            onClick={() => setPg(idx + 1)}
            style={{
              margin: "0 5px",
              background: pg === idx + 1 ? "#333" : "#fff",
              color: pg === idx + 1 ? "#fff" : "#333",
              border: "1px solid #333"
            }}
          >
            {idx + 1}
          </button>
        ))}

        <button
          disabled={pg === total}
          onClick={() => setPg(pg + 1)}
          style={{ margin: "0 6px" }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;

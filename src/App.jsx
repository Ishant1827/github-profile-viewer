import { useState } from "react";

function App() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  const searchUser = async () => {
    try {
      setError("");

      const response = await fetch(
        `https://api.github.com/users/${username}`
      );

      if (!response.ok) {
        throw new Error("User not found");
      }

      const data = await response.json();

      setUser(data);
    } catch (err) {
      setError("User not found");
      setUser(null);
    }
  };

  return (
    <div
      style={{
        textAlign: "center",
        padding: "30px",
        fontFamily: "Arial",
      }}
    >
      <h1>GitHub Profile Viewer</h1>

      <input
        type="text"
        placeholder="Enter GitHub Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{
          padding: "10px",
          marginRight: "10px",
        }}
      />

      <button
        onClick={searchUser}
        style={{
          padding: "10px 20px",
          cursor: "pointer",
        }}
      >
        Search
      </button>

      {error && (
        <p style={{ color: "red" }}>
          {error}
        </p>
      )}

      {user && (
        <div
          style={{
            marginTop: "20px",
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "20px",
            width: "350px",
            marginLeft: "auto",
            marginRight: "auto",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <img
            src={user.avatar_url}
            alt={user.login}
            width="150"
            style={{
              borderRadius: "50%",
            }}
          />

          <h2>{user.name}</h2>

          <p>{user.bio}</p>

          <p>
            <strong>Followers:</strong> {user.followers}
          </p>

          <p>
            <strong>Following:</strong> {user.following}
          </p>

          <p>
            <strong>Repositories:</strong> {user.public_repos}
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
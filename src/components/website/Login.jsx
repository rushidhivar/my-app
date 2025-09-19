import { useState } from "react";
import { api_url } from "../helpers/apihelpers";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const getLogin = async () => {
    try {
      const response = await fetch(`${api_url}/api/login`, {
        method: "post",
        body: JSON.stringify({
          username, password,
        }),
        headers: {
          "Content-Type": "application/json"
        }
      })

      const result = await response.json();
      if (result.status === 201) {
        alert(result.message);
        console.log(result);
    
        navigate("/user")
      } else {
        alert(result.message)
      }
    } catch (error) {

    }
  }



  return (
    <div style={{ maxWidth: "400px", margin: "50px auto" }}>
      <h2>Login</h2>
      <form onSubmit={getLogin}>
        <div style={{ marginBottom: "10px" }}>
          <label>Username:</label>
          <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
        </div>
        <div style={{ marginBottom: "10px" }}>
          <label>Password:</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
        </div>
        <button
          type="submit"
          style={{ width: "100%", padding: "10px", background: "blue", color: "white", border: "none", cursor: "pointer", }}
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;

import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import Computer from "../assets/Computer.jpg";
import { useState } from "react";
import axios from "axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("employee"); 
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      
      const res = await axios.get("http://localhost:5173/user");
      const user = res.data.find(
        (data) => data.email === email && data.Password === password
      );

      if (user) {
        dispatch({ type: "LOGIN_SUCCESS", payload: user });

        // role check செய்து அந்தந்த page-க்கு navigate
        if (role === "manager") {
          navigate("/manager");
        } else if (role === "employee") {
          navigate("/employee");
        } else if (role === "dashboard") {
          navigate("/dashboard");
        }
      } else {
        dispatch({ type: "LOGIN_ERROR", payload: "Invalid credentials" });
        alert("Invalid username or password!");
      }
    } catch (error) {
      dispatch({ type: "LOGIN_ERROR", payload: "Server error" });
      alert("Server Error!");
    }
  };

  return (
    <div
      className="h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: `url(${Computer})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        width: "100%",
      }}
    >
      <form
        onSubmit={handleLogin}
        className="bg-white p-6 rounded-2xl shadow-lg w-80"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Username"
          className="w-full p-2 border mb-3 rounded"
          type="email"
          required
        />

        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="w-full p-2 border mb-3 rounded"
          type="password"
          required
        />

        <br /> <br />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full p-2 border rounded"
        >
          <option value="dashboard">Dashboard</option>
          <option value="manager">Manager</option>
          <option value="employee">Employee</option>
        </select>

        <br /> <br />

        <button className="bg-blue-500 text-white w-full py-2 rounded">
          Login
        </button>

        <p className="mt-3 text-sm text-center">
          No account?{" "}
          <Link to="/register" className="text-blue-500">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}

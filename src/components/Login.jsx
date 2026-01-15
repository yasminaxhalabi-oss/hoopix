import React, { useContext, useState } from "react";
import axios from "axios";
import { TextField, Button } from "@mui/material";
import "../App.css";
import { authContext } from "../AuthContext";
import { useNavigate } from "react-router-dom";


function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const {user, setUser} = useContext(authContext)
  const navigate = useNavigate()
  const validate = () => {
    let isValid = true;
    let newErrors = {};

    if (!email) {
      isValid = false;
      newErrors.email = "Email is required";
    }

    if (!password) {
      isValid = false;
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      const response = await axios.post("http://localhost:8000/api/auth/login",
        {
          email,
          password,
        },
        {withCredentials: true}
      );

      // localStorage.setItem("token", response.data.token);
      setUser(response.data);
      alert("Login successful");
      navigate("/")


    } catch (error) {
      console.log(error)
      setErrors({
        general: "Email or password is incorrect",
      });
    }
  };

  const handleLogout = () => {
    document.cookie = "jwt=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;"
    setUser(null);
    setEmail("");
    setPassword("");
  };

  return (
  <div className="auth-container">
    <div className="auth-card fade-in">
      <h2>Welcome Back 👋</h2>
      <p className="auth-subtitle">Log in to your account</p>

      <form onSubmit={handleLogin}>
        <TextField
          fullWidth
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={!!errors.email}
          helperText={errors.email}
        />

        <TextField
          fullWidth
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={!!errors.password}
          helperText={errors.password}
        />

        {errors.general && (
          <p className="auth-error">{errors.general}</p>
        )}

        <Button type="submit" className="btn btn-primary">
          Log In
        </Button>
      </form>
    </div>
  </div>
  );
}
export default Login;

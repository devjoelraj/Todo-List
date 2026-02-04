import React, { useState } from "react";
import "./index.css";
import { loginService, registerService } from "../../api/services/authServices";
import { useNavigate } from "react-router-dom";

const AuthScreen = () => {
  const navigate = useNavigate();
  const [userCredentials, setUserCredentials] = useState({
    email: "",
    password: "",
  });

  const [isLogin, setIsLogin] = useState(true);

  const renderingInputs = (e) => {
    const { name, value } = e.target;
    setUserCredentials({ ...userCredentials, [name]: value });
  };

  const handleSumbit = async (e) => {
    e.preventDefault();

    if (!userCredentials.email || !userCredentials.password) {
      alert("Please enter email and password");
      return;
    }
    if (isLogin) {
      try {
        const postResponse = await loginService(userCredentials);

        if (postResponse !== "invalid") {
          if (postResponse?.status === "success") {
            alert("login successfully");
            navigate("/todo");
          } else {
            console.log("error while loging");
          }
        } else {
          console.log("someting went wrong");
        }
      } catch (err) {
        console.error("Login error:", err);
        alert("Something went wrong. Try again.");
      }
    } else {
      try {
        const postRegreponse = await registerService(userCredentials);
        if (postRegreponse !== "invalid") {
          if (postRegreponse?.status === "success") {
            alert("reg successfully");
          } else {
            console.log("error while loging");
          }
        } else {
          console.log("someting went wrong");
        }
      } catch (err) {
        console.error("Login error:", err);
        alert("Something went wrong. Try again.");
      }
    }
  };

  return (
    <div className="page-wrapper">
      <form className="form-container" onSubmit={handleSumbit}>
        <h2 className="form-title">{isLogin ? "Login" : "Sign Up"}</h2>

        <label className="form-label">email</label>
        <input
          type="text"
          value={userCredentials.email}
          name="email"
          onChange={renderingInputs}
          className="input-box"
        />

        <label className="form-label">Password</label>
        <input
          type="password"
          value={userCredentials.password}
          name="password"
          onChange={renderingInputs}
          className="input-box"
        />

        <p className="toggle-text" onClick={() => setIsLogin(!isLogin)}>
          {isLogin
            ? "Don't have an account? Sign up"
            : "Already have an account? Login"}
        </p>

        <button className="btn-submit">Submit</button>
      </form>
    </div>
  );
};

export default AuthScreen;

import React, { useState } from "react";
import "./SignupForm.css";

const SignupForm = () => {
  // --------- 1. New state for toggling forms ----------
  const [showLogin, setShowLogin] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

 
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [loginErrors, setLoginErrors] = useState({});
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  const validate = (form, name, value) => {
    let error = "";

    if (form === "signup") {
      if (name === "name" && !value.trim()) error = "Name is required";

      if (name === "email") {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) error = "Invalid email format";
      }

      if (name === "password" && value.length < 6)
        error = "Password must be at least 6 characters";
    }

    if (form === "login") {
      if (name === "email") {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) error = "Invalid email format";
      }

      if (name === "password" && value.length < 6)
        error = "Password must be at least 6 characters";
    }

    if (form === "signup") {
      setErrors((prev) => ({ ...prev, [name]: error }));
    } else {
      setLoginErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleChange = (form, e) => {
    const { name, value } = e.target;
    validate(form, name, value);

    if (form === "signup") {
      setFormData({ ...formData, [name]: value });
    } else {
      setLoginData({ ...loginData, [name]: value });
    }
  };

  
  const handleSubmit = (form, e) => {
    e.preventDefault();

    if (form === "signup") {
  
      if (!formData.name || !formData.email || !formData.password) {
        alert("Please fill all fields");
        return;
      }

      if (Object.values(errors).some((err) => err !== "")) {
        alert("Please fix errors in signup form");
        return;
      }
      alert(`Registered Successfully! Welcome, ${formData.name}`);

    } else {
     
      if (!loginData.email || !loginData.password) {
        alert("Please fill all fields");
        return;
      }
      if (Object.values(loginErrors).some((err) => err !== "")) {
        alert("Please fix errors in login form");
        return;
      }
      alert(`Logged In Successfully! Welcome back, ${loginData.email}`);
     
    }
  };

 
  return (
    <div className="signup-container">

      {!showLogin && (
        <form className="signup-form" onSubmit={(e) => handleSubmit("signup", e)}>
          <h2>Create Account</h2>

          <div className="input-wrapper">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={(e) => handleChange("signup", e)}
            />
          </div>
          {errors.name && <p className="error">{errors.name}</p>}

          <div className="input-wrapper">
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={(e) => handleChange("signup", e)}
            />
          </div>
          {errors.email && <p className="error">{errors.email}</p>}

          <div className="input-wrapper password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={(e) => handleChange("signup", e)}
            />
            <button
              type="button"
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          {errors.password && <p className="error">{errors.password}</p>}

          <button type="submit">Register</button>

          
          <p className="toggle-text">
            Already have an account?{" "}
            <button
              type="button"
              className="toggle-btn"
              onClick={() => setShowLogin(true)}
            >
              Login
            </button>
          </p>
        </form>
      )}

      {}
      {showLogin && (
        <form className="signup-form" onSubmit={(e) => handleSubmit("login", e)}>
          <h2>Log In</h2>

          <div className="input-wrapper">
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={loginData.email}
              onChange={(e) => handleChange("login", e)}
            />
          </div>
          {loginErrors.email && <p className="error">{loginErrors.email}</p>}

          <div className="input-wrapper password-wrapper">
            <input
              type={showLoginPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={loginData.password}
              onChange={(e) => handleChange("login", e)}
            />
            <button
              type="button"
              className="toggle-password"
              onClick={() => setShowLoginPassword(!showLoginPassword)}
            >
              {showLoginPassword ? "Hide" : "Show"}
            </button>
          </div>
          {loginErrors.password && <p className="error">{loginErrors.password}</p>}

          <button type="submit">Login</button>

          {}
          <p className="toggle-text">
            Don't have an account?{" "}
            <button
              type="button"
              className="toggle-btn"
              onClick={() => setShowLogin(false)}
            >
              Register
            </button>
          </p>
        </form>
      )}
    </div>
  );
};

export default SignupForm;

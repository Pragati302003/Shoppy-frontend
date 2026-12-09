import React, { useEffect, useState } from "react";
import "./CSS/Login.css";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import axios from 'axios'
import {useNavigate} from 'react-router-dom'

const Login = () => {


  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);

  const api_url = import.meta.env.VITE_API_URL
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();

    // console.log("Login Data:", formData);

    // self code

    try {
      const res = await axios.post(`${api_url}/api/user/login`,formData)
      sessionStorage.setItem('token',res.data.token)
      alert("Login form submitted successfully!");
      console.log(res);
      
      
    } catch (error) {
      console.log(error);
      
      alert(error.response?.data?.message || "Invalid email or password");

      
    }

    

    setFormData({
      email: "",
      password: ""
    });
  };


  useEffect(()=>{
    if(sessionStorage.getItem('token')){
      navigate('/profile')
    }
  })

  return (
    <>
    <Header/>
    <div className="login-page">

      <div className="login-container">

        <div className="login-heading">
          <h1>Welcome Back!</h1>
          <p>Login to your Shoppy account</p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="login-input-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="login-input-group">
            <label>Password</label>

            <div className="login-password-box">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="login-forgot">
            <a href="/forgot-password">Forgot Password?</a>
          </div>

          <button type="submit" className="login-submit-btn">
            Login
          </button>

        </form>

        <p className="login-signup-text">
          Don't have an account? <a href="/signup">Signup</a>
        </p>

      </div>

    </div>
    <Footer/>
    </>
  );
};

export default Login;

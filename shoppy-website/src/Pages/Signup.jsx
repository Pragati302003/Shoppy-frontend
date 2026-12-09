import React, { useState } from "react";
import "./CSS/Signup.css";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import axios from 'axios'
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: ""
  });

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

    console.log("Signup Data:", formData);

    //SELF CODE API FETCH AND DATA SAVE IN MONGODB

    try {
      const res = await axios.post(`${api_url}/api/user/register`,formData)
      if(res.success){
        alert("Signup Sucesssfully")
      }

      
    } catch (error) {     
      console.log(error);
    }


    




    // alert("Signup form submitted successfully!");

    setFormData({
      name: "",
      email: "",
      phone: "",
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
        <div className="signup-page">

      <div className="signup-container">

        <div className="signup-heading">
          <h1>Create Account</h1>
          <p>Join Shoppy and start shopping today!</p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="signup-input-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="signup-input-group">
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

          <div className="signup-input-group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              pattern="[0-9]{10}"
              maxLength="10"
              required
            />
          </div>

          <div className="signup-input-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              minLength="6"
              required
            />
          </div>

          <button type="submit" className="signup-submit-btn">
            Create Account
          </button>

        </form>

        <p className="signup-login-text">
          Already have an account? <a href="/login">Login</a>
        </p>

      </div>

    </div>
    <Footer/>
  </>
  );
};

export default Signup;

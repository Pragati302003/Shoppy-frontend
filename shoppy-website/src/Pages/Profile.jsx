import React, { useEffect, useState } from "react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import {useNavigate} from 'react-router-dom'
import axios from "axios";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaShoppingBag,
  FaHeart,
  FaLock,
  FaEdit,
  FaSignOutAlt,
  FaBox,
  FaClipboardList
} from "react-icons/fa";
import "./CSS/Profile.css";

const Profile = () => {

  // sc
  const [user,setUser] = useState([])
  const navigate = useNavigate()

  const api_url = import.meta.env.VITE_API_URL
  const token = sessionStorage.getItem('token')

  const fetchUser = async()=>{
    try {
      const res = await axios.get(`${api_url}/api/user/get-single`,{
        headers:{
          Authorization:token
        }
      })
      console.log(res.data);
      
      setUser(res.data.data)
      
    } catch (error) {
      console.log(error);

      
      
    }
    
  }

  useEffect(()=>{
    if(!token){
      navigate('/login')
    }
    fetchUser()
  },[])



  const [isEditing, setIsEditing] = useState(false);

  // const [user, setUser] = useState({
  //   name: "Your Name",
  //   email: "yourname@gmail.com",
  //   phone: "9876543210",
  //   address: "Enter your address"
  // });

  const [editData, setEditData] = useState(user);

  const handleChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    setUser(editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData(user);
    setIsEditing(false);
  };

  return (
    <>
      <Header />

      <div className="profile-page">

        {/* Page Heading */}
        <div className="profile-heading">
          <h1>My Profile</h1>
          <p>Manage your personal information and account settings.</p>
        </div>

        <div className="profile-container">

          {/* Profile Sidebar */}
          <div className="profile-sidebar">

            <div className="profile-user-card">

              <div className="profile-avatar">
                <FaUser />
              </div>

              <h2>{user.name}</h2>
              <p>{user.email}</p>

              <span className="profile-member-badge">
                Shoppy Member
              </span>

            </div>

            <div className="profile-menu">

              <a href="/profile" className="profile-menu-active">
                <FaUser /> My Profile
              </a>

              <a href="/orders">
                <FaBox /> My Orders
              </a>

              <a href="/cart">
                <FaShoppingBag /> My Cart
              </a>

              <a href="/wishlist">
                <FaHeart /> My Wishlist
              </a>

              <a href="/change-password">
                <FaLock /> Change Password
              </a>

              <button
                className="profile-logout"
                onClick={() => alert("Logout functionality will be added later.")}
              >
                <FaSignOutAlt /> Logout
              </button>

            </div>

          </div>

          {/* Profile Main Content */}
          <div className="profile-main">

            {/* Account Overview */}
            <div className="profile-overview">

              <div className="profile-overview-card">
                <div className="overview-icon">
                  <FaClipboardList />
                </div>
                <div>
                  <h3>0</h3>
                  <p>Total Orders</p>
                </div>
              </div>

              <div className="profile-overview-card">
                <div className="overview-icon">
                  <FaShoppingBag />
                </div>
                <div>
                  <h3>0</h3>
                  <p>Pending Orders</p>
                </div>
              </div>

              <div className="profile-overview-card">
                <div className="overview-icon">
                  <FaHeart />
                </div>
                <div>
                  <h3>0</h3>
                  <p>Wishlist Items</p>
                </div>
              </div>

            </div>

            {/* Personal Information */}
            <div className="profile-details-card">

              <div className="profile-card-heading">
                <div>
                  <h2>Personal Information</h2>
                  <p>View and update your personal details.</p>
                </div>

                {!isEditing && (
                  <button
                    className="profile-edit-btn"
                    onClick={() => setIsEditing(true)}
                  >
                    <FaEdit /> Edit Profile
                  </button>
                )}
              </div>

              <form onSubmit={handleSave}>

                <div className="profile-form-grid">

                  <div className="profile-field">
                    <label>Full Name</label>
                    <div className="profile-input">
                      <FaUser />
                      <input
                        type="text"
                        name="name"
                        value={isEditing ? editData.name : user.name}
                        onChange={handleChange}
                        readOnly={!isEditing}
                        required
                      />
                    </div>
                  </div>

                  <div className="profile-field">
                    <label>Email Address</label>
                    <div className="profile-input">
                      <FaEnvelope />
                      <input
                        type="email"
                        name="email"
                        value={isEditing ? editData.email : user.email}
                        onChange={handleChange}
                        readOnly={!isEditing}
                        required
                      />
                    </div>
                  </div>

                  <div className="profile-field">
                    <label>Phone Number</label>
                    <div className="profile-input">
                      <FaPhone />
                      <input
                        type="tel"
                        name="phone"
                        value={isEditing ? editData.phone : user.phone}
                        onChange={handleChange}
                        readOnly={!isEditing}
                        maxLength="10"
                      />
                    </div>
                  </div>

                  <div className="profile-field">
                    <label>Address</label>
                    <div className="profile-input">
                      <FaMapMarkerAlt />
                      <input
                        type="text"
                        name="address"
                        value={isEditing ? editData.address : user.address}
                        onChange={handleChange}
                        readOnly={!isEditing}
                      />
                    </div>
                  </div>

                </div>

                {isEditing && (
                  <div className="profile-form-actions">
                    <button type="button" onClick={handleCancel}>
                      Cancel
                    </button>

                    <button type="submit">
                      Save Changes
                    </button>
                  </div>
                )}

              </form>

            </div>

            {/* Recent Orders */}
            <div className="profile-details-card recent-orders">

              <div className="profile-card-heading">
                <div>
                  <h2>Recent Orders</h2>
                  <p>Keep track of your latest purchases.</p>
                </div>

                <a href="/orders">View All</a>
              </div>

              <div className="empty-orders">
                <FaBox />
                <h3>No Orders Yet</h3>
                <p>
                  You haven't placed any orders yet.
                  Start shopping and your orders will appear here.
                </p>

                <a href="/products">Explore Products</a>
              </div>

            </div>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
};

export default Profile;

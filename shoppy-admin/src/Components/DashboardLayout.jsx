import React, { useState } from 'react'
import './CSS/DashboardLayout.css'
import { IoCloseSharp, IoGridOutline, IoMenu } from "react-icons/io5";
import { RiAccountCircleFill, RiLogoutBoxLine } from "react-icons/ri";
import { MdCategory } from "react-icons/md";
import { IoIosArrowDown } from "react-icons/io";
import { NavLink } from 'react-router-dom';
import { useEffect } from 'react';
import axios from 'axios'

import {
  MdOutlineInventory2,
  MdOutlineShoppingBag,
  MdOutlinePeopleAlt,
  MdOutlineContactSupport
} from "react-icons/md";


const DashboardLayout = ({ children }) => {

  const [sidebarOpen, setSidebarOpen] = useState(false)


  const [timmer,setTimmer]= useState(300)

  useEffect(()=>{
    if(!localStorage.getItem('token')){
      window.location.href='/'
    }
      
    //   const resetTimmer = async() =>{
    //     setTimmer(300)
    //     try {
    //       const res = await axios.get('http://localhost:4000/api/user/refresh',{
    //         headers:{
    //           'Authorization':localStorage.getItem('token')
    //         }
    //       })
    //       localStorage.setItem('token',res.data.token)
          
    //     } catch (error) {
    //       console.log(error);  
    //     }
    //   }

    // // What a person can do on laptop all activities mentioned below
    // // When user is inactive for 60 sec no mousemove,no click no keydown after 60sec that is 1 min user will get logged out
    //   window.addEventListener('mousemove',resetTimmer)    //reset timer to 60s
    //   window.addEventListener('click',resetTimmer)
    //   window.addEventListener('keydown',resetTimmer)
    //   const timer = setInterval(()=>{
    //     setTimmer((p)=>{
    //       if(p<=1){
    //         sessionStorage.removeItem('token')
    //         window.location.href = '/'      //used to navigate to route...that is login page...same work as useNavigate
    //         return 0
    //       }
    //       return p-1      //after ever sec(1000) 1 sec kam hota rhega
    //     })
    //   },1000)
    //   return ()=>{
    //     clearInterval(timer)
    //     window.removeEventListener('mousemove',resetTimmer)
    //     window.removeEventListener('click',resetTimmer)
    //     window.removeEventListener('keydown',resetTimmer)
    //   }
  },[])

  // let time=Math.floor(timmer/10)
  // let min = Math.floor(timmer/60)
  // let sec = timmer%60


  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
  }

  const closeSidebar = () => {
    setSidebarOpen(false)
  }

  const handleLogout = async() => {
    try {
      const res = await axios.get('http://localhost:4000/api/user/logout',{
        headers:{
          'Authorization':sessionStorage.getItem('token')
        }
      })
      console.log(res);
      if(res.data.success){
        sessionStorage.removeItem('token')
        window.location.href='/'
      }
      
      
    } catch (error) {
      console.log(error);
      
      
    }
  }

  return (
    <div className={`dashboardLayout-outer ${sidebarOpen ? "sidebar-open" : ""}`}>

      {/* MOBILE OVERLAY */}
      <div
        className="sidebar-overlay"
        onClick={closeSidebar}
      ></div>

      {/* SIDEBAR */}

      <div className="dashboardLayout-sidebar">

        <div className="sidebar-top">

          <div className="sidebar-logo">
            <h1>SHOPPY<span>.</span></h1>
            <p>ADMIN PANEL</p>
          </div>

          <button
            className="sidebar-mobile-close"
            onClick={closeSidebar}
          >
            <IoCloseSharp />
          </button>

        </div>

        <div className="sidebar-menu">

          <p className="sidebar-heading">MAIN MENU</p>

          <ul>
            <li>
              <NavLink to='/dashboard'
                onClick={closeSidebar}
                className={({ isActive }) => `navLink ${isActive ? "active" : ""}`}>
                <IoGridOutline />
                <span>Dashboard</span>
              </NavLink>
            </li>

            <li>
              <NavLink to='/products'
                onClick={closeSidebar}
                className={({ isActive }) => `navLink ${isActive ? "active" : ""}`}>
                <MdOutlineInventory2 />
                <span>Products</span>
              </NavLink>
            </li>

            <li>
              <NavLink to='/orders'
                onClick={closeSidebar}
                className={({ isActive }) => `navLink ${isActive ? "active" : ""}`}>
                <MdOutlineShoppingBag />
                <span>Orders</span>
              </NavLink>
            </li>

            <li>
              <NavLink to='/users'
                onClick={closeSidebar}
                className={({ isActive }) => `navLink ${isActive ? "active" : ""}`}>
                <MdOutlinePeopleAlt />
                <span>Users</span>
              </NavLink>
            </li>

            <li>
              <NavLink to='/category'
                onClick={closeSidebar}
                className={({ isActive }) => `navLink ${isActive ? "active" : ""}`}>
                <MdCategory />
                <span>Category</span>
              </NavLink>
            </li>

            <li>
              <NavLink to='/contacts'
                onClick={closeSidebar}
                className={({ isActive }) => `navLink ${isActive ? "active" : ""}`}>
                <MdOutlineContactSupport />
                <span>Contacts</span>
              </NavLink>
            </li>
          </ul>

        </div>

        <div className="sidebar-bottom">
          <button onClick={handleLogout}>
            <RiLogoutBoxLine />
            <span>Logout</span>
          </button>
        </div>

      </div>

      {/* MAIN SECTION */}

      <div className="dashboardLayout-main">

        <div className="dashboardLayout-header">

          <div className="header-first">

            <button
              className="sidebar-toggle-btn"
              onClick={toggleSidebar}
              aria-label="Toggle Sidebar"
            >
              {sidebarOpen ? <IoCloseSharp /> : <IoMenu />}
            </button>

            <div>
              <h1>Welcome Back, Admin!</h1>
              <p>Manage your store from here.</p>
            </div>

          </div>

          {/* <p>{min}:{String(sec).padStart(2,0)}</p> */}
          <div className="dashboardLayoutAdmin">
            <RiAccountCircleFill />
            {/* {min}:{String(sec).padStart(2,0)} */}
            <span>Admin</span>
            <IoIosArrowDown />
          </div>

        </div>

        <div className="dashboardLayout-content">
          {children}
        </div>

      </div>

    </div>
  )
}

export default DashboardLayout

import React, { Profiler } from 'react'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import Home from './Pages/Home'
import Login from './Pages/Login'
import Signup from './Pages/Signup'
import Contact from './Pages/Contact'
import Orders from './Pages/Orders'
import Cart from './Pages/Cart'
import Products from './Pages/Products'
import About from './Pages/About'
import Profile from './Pages/Profile'
import Category from '../../shoppy-admin/src/Pages/Category'

const App = () => {
  return (
    <>
      <Router>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/signup' element={<Signup/>}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/cart' element={<Cart/>}/>
          <Route path='/products' element={<Products/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/profile' element={<Profile/>}/>
          <Route path='/orders' element={<Orders/>}/>
          <Route path='/category' element={<Category/>}/>
         

        </Routes>
      </Router>
    </>
  )
}

export default App
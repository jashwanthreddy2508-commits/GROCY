import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Cart from './pages/cart'
import ProductDetails from './pages/productdetails'
import ProductList from './pages/productlist'
import './App.css'
import Contact from './pages/contact'
import Help from './pages/help'
import CartProvider from './pages/Cartcontext'
import Login from './pages/login'
import Signup from './pages/signup'
import { Private, Protected } from './pages/authorized'

function App() {
 

  return (
    <CartProvider>
      <Routes>
        <Route path="/home" element={<Home />} />
        
        <Route
          path="/productlist"
          element={<ProductList  />}
        />

        <Route
          path="/productdetails/:productId"
          element={<ProductDetails />}
        />

        <Route element={<Private/>}>
        <Route
          path="/cart"
          element={<Cart/>}
        />
        </Route>

        <Route path="/contact" element={<Contact />} />
        <Route path="/" element={<Home />} />
        <Route path="/help" element={<Help />} />

        <Route element={<Protected />}>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Route>
      </Routes>
    </CartProvider>
  )
}

export default App

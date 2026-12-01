import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import Signup from './auth/Signup.jsx'
import Login from './auth/Login.jsx'
import CreateProduct from './products/CreateProduct.jsx'
import ProductList from './products/ProductList.jsx'
import ViewProduct from './products/ViewProduct.jsx'
import ChangePassword from './users/ChangePassword.jsx'
import UserList from './users/UserList.jsx'
import ViewCart from './cart/ViewCart.jsx'
import OrderSummary from './order/OrderSummary.jsx'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  //   <App />
  // </StrictMode>

  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Signup />} />
      <Route path="/register" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/addProduct" element={<CreateProduct />} />
      <Route path="/products" element = {<ProductList/> } />
      <Route path="/viewProduct/:id" element = {<ViewProduct />} />
      <Route path="/editProduct/:id" element = {<CreateProduct />} />

      <Route path="/viewCart" element={<ViewCart />} />
      <Route path="/users" element={<UserList/>} />
      <Route path="/changePassword" element = {<ChangePassword />} />
      <Route path="/orderSummary/:orderId" element={<OrderSummary />} />
    </Routes>
  </BrowserRouter>
)
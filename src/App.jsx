// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import LoginPage from './components/login'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//     <LoginPage />
//     </>
//   )
// }

// export default App

import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./components/login";
import Post from "./components/post";
import RegisterUser from "./components/register";
import User from "./components/user";
import PostDetail from "./components/postdetail";
import Admin from "./components/admin";
import AdminUserView from "./components/userPost";
import Products from "./components/store/product";
import "./index.css";
import Layout from "./components/layout";
import ProductSlider from "./components/store/productSlider";
import "bootstrap/dist/css/bootstrap.min.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// we have used the declarative way of using the router

function App() {
  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<RegisterUser />} />
        <Route path="/store" element={<Products />} />
        <Route element={<Layout />}>
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin/user-posts" element={<AdminUserView />} />
          <Route path="/post" element={<Post />} />
          <Route path="/post/:id" element={<PostDetail />} />
          <Route path="/user" element={<User />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

//older version of router

// return (
//  <Router>
//  <Switch>
//  <Route path="/" exact component={<LoginPage />} />
//  <Route path="/post" component={<Post />} />
//  <Route path="/register" component={<RegisterUser />} />
//  </Switch>
//  </Router>
//  );

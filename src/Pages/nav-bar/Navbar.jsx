import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.js';
import { Link } from "react-router";
import'./Navbar.css'
import logo from'../../Compoments/images/logo.png';
// import hero from './images/Delicious.png'


export default function Navbar() {
  return (
    <div >
       {/* <div className='collapse navbar-collapse'>
       <img src={logo}  className='logo' alt="" height={80} width={240}/>
       <ul className='menu'>
        <li className='nav-item'>ABOUT US</li>
        <li className='nav-item'>PRODUCTS</li>
        <li className='nav-item'>SIGNATURES</li>
        <li className='nav-item'>CONTACT US</li>
       </ul>



       <div className='so'>
        <p className='search nav-item'>SEARCH   <i className='sicon' class="fa-solid fa-magnifying-glass"></i></p>
        <p className='order nav-item'>ORDER ONLINE   <i  className='sicon'class="fa-solid fa-bag-shopping"></i></p>
       </div>
       </div> */}
       <nav class="navbar  navbar-expand-lg ">
  <div class="container-fluid">
    <img src={logo}  className='logo ' alt="" height={80} width={240}/>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class=" collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="menu nav-underline navbar-nav  me-auto mb-2 mb-lg-0">
        {/* <li class="nav-item">
          <a class="nav-link " aria-current="page" href="#"></a>
        </li> */}
        <li class="nav-item">
          <Link className='a' to={'/'}>Home</Link>
        </li>
        <li class="nav-item">
          <Link className='a' to={'/Products'}>Products</Link>
        </li>
        <li class="nav-item">
          <Link className='a'>Order Online</Link>
        </li>
        <li class="nav-item">
           <Link className='a' to={'/About'}>About Us</Link>
        </li> 
         <li>
         <Link className='a' to={'/contact'}>Contact</Link>
        </li>
       

       
     
      </ul>
      <form class="d-flex" role="search">
       <Link to={'/cart'}><i class="fa-solid fa-cart-shopping" ></i></Link>
       <i class="fa-solid fa-magnifying-glass"></i>
      
      </form>
    </div>
  </div>
</nav>
    </div>
    
  )
}


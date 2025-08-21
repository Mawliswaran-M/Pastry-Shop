// import React, { useState } from 'react'
import Navbar from '../nav-bar/Navbar'
import './Desserts.css'
import dessert from '../../Compoments/images/dessert.png'
import { Link } from 'react-router-dom'
import desserts from './dessert'
import { useContext } from 'react'
import { CartContext } from '../Cart/Cart'



const Desserts = () => {
  const {addToCart } = useContext(CartContext)
  return (
    <div>
           <div className='cake'>
      <Navbar/>
      <div className="cakedetail  ">
        <h2 className='mt-5 text-center'>DESSERTS</h2>
        <p className='emoj text-center'> 🔷🔷🔷🔷</p>
        <p className='cakedesc text-center' >Elevate every celebration with our exquisite selection of handcrafted desserts. 
        Artfully curated and decadently delicious, each creation is a harmonious blend of flavor, elegance, and indulgence.</p>
      </div>
      <img className='cakepic' src={dessert}alt="" height={200} width={200} />
    </div>

    <div className="ms-0 row">
    <div className="d-none d-lg-block   col-2">
<p>PRODUCTS</p>
<hr />
<Link className='link' to={'/cakes'} ><i className="fa-solid fa-chevron-right"></i> Cakes</Link><br />
<Link className='link' to={'/cookies'}><i className="fa-solid fa-chevron-right"></i> Cookies</Link><br />
<Link className='link' to={'/desserts'}><i class="fa-solid fa-chevron-down"></i> Desserts</Link><br />
<Link className='link' to={'/pastry'}><i className="fa-solid fa-chevron-right"></i> Pastry</Link>
      </div>
      
      <div className="col-10">
      <div className=" cake-menu">
      {/* <h2 className='text-center'>Our Cookies</h2> */}
      <div className="cake-list">
        {desserts.map((item,id) => (
          <div key={id} className=" cake-item">
            <img src={item.image} alt={item.name} height={280} width={300}/>
           <h3 className='text-start cake-name'>{item.name}</h3>
           <div className='d-flex justify-content-between '>
           <p className='text-start text-price'>{item.price}</p>
           <button className='order' onClick={()=> addToCart(item)}>Order Online</button> 
           </div>
          </div>
        ))}
      </div>
    </div>
      </div>
    </div>

    </div>
    
  )
}

export default Desserts
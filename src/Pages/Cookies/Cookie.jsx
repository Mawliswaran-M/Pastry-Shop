import React, { useContext } from 'react'
import cookie from '../../Compoments/images/cookiegr.png'
import './Cookie.css'
import Navbar from '../nav-bar/Navbar'
import cookies from './cookies'
import { Link } from 'react-router-dom'
import { CartContext } from '../Cart/Cart'
// import cookies from './cookie'

const Cookie = () => {
  const { addToCart } = useContext(CartContext)
  return (
    <div>
          <div className='cake'>
      <Navbar/>
      <div className="cakedetail  ">
        <h2 className='mt-5 text-center'>COOKIES</h2>
        <p className='emoj text-center'> 🔷🔷🔷🔷</p>
        <p className='cakedesc text-center' >“Whether it's a simple moment of indulgence or a joyful celebration,
             cookies make everything better! Our handcrafted cookies are little bites of happiness—crisp, chewy,
             and made to delight both the eyes and the taste buds.</p>
      </div>
      <img className='cakepic' src={cookie}alt="" height={300} width={300} />
    </div>

    <div className="ms-0 row">
    <div className="d-none d-lg-block   col-2">
<p>PRODUCTS</p>
<hr />
<Link className='link' to={'/cakes'}><i className="fa-solid fa-chevron-right"></i> Cakes</Link><br />
<Link className='link' to={'/cookies'}><i class="fa-solid fa-chevron-down"></i> Cookies</Link><br />
<Link className='link' to={'/desserts'}><i className="fa-solid fa-chevron-right"></i> Desserts</Link><br />
<Link className='link' to={'/pastry'}><i className="fa-solid fa-chevron-right"></i> Pastry</Link>
      </div>
      <div className="col-10">
      <div className=" cake-menu">
      {/* <h2 className='text-center'>Our Cookies</h2> */}
      <div className="cake-list">
        {cookies.map((item,id) => (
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

export default Cookie
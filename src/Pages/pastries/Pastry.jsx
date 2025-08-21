import React, { useContext } from 'react'
import Navbar from '../nav-bar/Navbar'
import pastrygr from '../../Compoments/images/pastrygr.png'
import './Pastry.css'
import { Link } from 'react-router-dom'
import pastry from './Pastries'
import { CartContext } from '../Cart/Cart'


const Pastry = () => {
  const {addToCart} = useContext(CartContext)
  return (
    <div>
         <div className='cake'>
      <Navbar/>
      <div className="cakedetail  ">
        <h2 className='mt-5 text-center'>PASTRY</h2>
        <p className='emoj text-center'> 🔷🔷🔷🔷</p>
        <p className='cakedesc text-center' >Any celebration, whether a quiet morning or a lavish affair, 
            is made sweeter with pastries! 
            We offer a delightful array of handcrafted pastries that are as beautiful as they are delicious.</p>
      </div>
      <img className='cakepic' src={pastrygr}alt="" height={150} width={200} />
    </div>

    <div className="ms-0 row">
    <div className="d-none d-lg-block  col-2">
          <p>PRODUCTS</p>
<hr />
<Link className='link' to={'/cakes'}><i className="fa-solid fa-chevron-right"></i> Cakes</Link><br />
<Link className='link' to={'/cookies'}><i className="fa-solid fa-chevron-right"></i> Cookies</Link><br />
<Link className='link' to={'/desserts'}><i className="fa-solid fa-chevron-right"></i> Desserts</Link><br />
<Link className='link' to={'/pastry'}><i class="fa-solid fa-chevron-down"></i> Pastry</Link>

    
          </div>
      <div className="col-10">
        <div className="cake-list">
          {pastry.map((item,id) =>(
            <div key={id} className="cake-item">
              <img src={item.image} alt={item.name} height={280} width={300}/>
           <h3 className='text-start cake-name'>{item.name}</h3>
           <div className='d-flex justify-content-between '>
           <p className='text-start text-price'>{item.price}</p>
           <button className='order' onClick={()=>addToCart(item)}>Order Online</button> 
           </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    </div>

  )
}

export default Pastry
import  { useContext } from 'react'
import './Cake.css';
import Navbar from '../nav-bar/Navbar';
import cake from '../../Compoments/images/cakedec.png';
import cakes from './cakes';
import { Link } from 'react-router-dom';
import { CartContext } from '../Cart/Cart';

const Cake = () => {
  const { addToCart } = useContext(CartContext)
  return (
    
    <div className='cake'>
      <Navbar/>
      <div className="cakedetail  ">
        <h2 className='mt-5 text-center'>CAKES</h2>
        <p className='emoj text-center'> 🔷🔷🔷🔷</p>
        <p className='cakedesc text-center' >Any celebration, whether a cozy gathering or an extravagent party,
           is incomplete without cake! We offer a wide range of handcrafted speciality 
           cakes that are a treat to the eyes and also the taste buds.</p>
      </div>
      <img className='cakepic' src={cake}alt="" height={220} width={220} />

      <div>

        <div className="ms-0 row ">
          <div className="d-none d-lg-block  col-2">
          <p>PRODUCTS</p>
<hr />
<Link className='link' to={'/cakes'}><i class="fa-solid fa-chevron-down"></i> Cakes</Link><br />
<Link className='link' to={'/cookies'}><i className="fa-solid fa-chevron-right"></i> Cookies</Link><br />
<Link className='link' to={'/desserts'}><i className="fa-solid fa-chevron-right"></i> Desserts</Link><br />
<Link className='link' to={'/pastry'}><i className="fa-solid fa-chevron-right"></i> Pastry</Link>

    
          </div>
          <div className="col-10">
          <div className=" cake-menu">
      {/* <h2 className='text-center'>Our Cakes</h2> */}
      <div className="cake-list">
        {cakes.map((item,id) => (
          <div key={id} className=" cake-item">
            <img src={item.image} alt={item.name} height={280} width={300}/>
           <h3 className='text-start cake-name'>{item.name}</h3>
           <div className='d-flex justify-content-between '>
           <p className='text-start text-price'>{item.price}</p>
           <button className='order' onClick={()=> {console.log('Button clicked', item); addToCart(item)}}>Order Online</button> 
           </div>
          </div>
        ))}
      </div>
    </div>
          </div>
        </div>

      
      </div>
    </div>

  )
}

export default Cake
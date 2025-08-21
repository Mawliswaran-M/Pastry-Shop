import React from 'react'
import'./Signature.css'
import cake from "../../Compoments/images/Red Cake.png"
import cookies from "../../Compoments/images/cookie.png"
import dessert from "../../Compoments/images/dessert.jpg"
import pastry from "../../Compoments/images/pastry.jpg"
import cup from "../../Compoments/images/cup(1)(1).png"
// import tea from "../../Compoments/images/teapot.png"
import { Link, Route, Routes } from 'react-router-dom'
import Cookie from '../Cookies/Cookie'
import Desserts from '../Desserts/Desserts'
const Signature = () => {
  return (
    <div>
    <div className='product-page'>
  
      <div className=''>
        <h3 className='text-center'>
          Our Products
          <p className='text-center'>🔷🔷🔷🔷</p>
        </h3>
      </div>
  
      <div className='container product-body'>
        <div className='row product-list'>
  
          <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
            <div className="card h-100">
              <img src={cake} className="card-img-top" alt="Cake" height={250} />
              <div className="card-body">
                <Link to="/cakes" className="link stretched-link">Cakes</Link>
              </div>
            </div>
          </div>
  
          <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
            <div className="card h-100">
              <img src={cookies} className="card-img-top" alt="Cookies" height={250} />
              <div className="card-body">
                <Link to="/cookies" className="link stretched-link">Cookies</Link>
              </div>
            </div>
          </div>
  
          <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
            <div className="card h-100">
              <img src={dessert} className="card-img-top" alt="Desserts" height={250} />
              <div className="card-body">
                <Link to="/desserts" className="link stretched-link">Desserts</Link>
              </div>
            </div>
          </div>
  
          <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
            <div className="card h-100">
              <img src={pastry} className="card-img-top" alt="Pastry" height={250} />
              <div className="card-body">
                <Link to="/pastry" className="link stretched-link">Pastry</Link>
              </div>
            </div>
          </div>
          
  
        </div>
        <img className='cup float' src={cup} alt="" height={150} width={150} />
      </div>
    </div>



  
  </div>
  
  )
}

<Routes>
  <Route path='/cookies' element={<Cookie/>}/>
  <Route path='/desserts' element={<Desserts/>}/>
</Routes>

export default Signature
import React from 'react'
import Navbar from '../nav-bar/Navbar'
import './About.css'
import store from './images/store1.jpg'
import stock from './images/stock.jpg'
import production from './images/production.jpg'
const About = () => {
  return (
    <div>
       <Navbar/>
       
        <div className="row shop-page container-fluid">
            <h3 className='text-center'>About Us</h3>
            <p className='text-center'>🔷🔷🔷🔷</p>
          <div className="col img-col ">
            <img src={store} alt="" className=''  height={400} width={400}/>
          </div>
          <div className="col img-col">
            <img src={stock} alt="" height={400} width={400}/>
          </div>
          <div className="col img-col">
            <img src={production} alt="" height={400} width={400}/>
          </div>
        </div>
        <div className="row">
          <p></p>
        </div>
    </div>
  )
}

export default About
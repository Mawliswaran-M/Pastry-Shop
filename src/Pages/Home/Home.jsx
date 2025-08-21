import React from 'react'
// import Navbar from '../nav-bar/Navbar'
// import Hero from './Pages/Hero/Hero';
import Hero from '../Hero/Hero';
import Navbar from '../nav-bar/Navbar';
import Shop from '../store/Shop';
import Signature from '../sign/Signature';
import Deliver from '../Delivery/Deliver';
import Contacts from '../contacts/Contacts';
// import Products from '../Products/Products';

const Home = () => {
  return (
    <div>
        <Navbar/>
        <Hero/>
         <Shop/>
         <Signature/>
         <Deliver/>
         <Contacts/>
         
    </div>
  )
}

export default Home
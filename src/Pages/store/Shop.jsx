import React from 'react'
import "./shop.css"
import front from "../../Compoments/images/front.jpg"

const Shop = () => {
  return (
    <div>
        <div className='one'>
    <h3 className='text-center'>Food of The Gods, Freshly Baked!</h3>
<div className='para d-flex justify-content-between'>
   <div className='para1'> 
    <p className='text-center'><h3>AUTHENTIC RECIPES</h3>Our products are based on
traditional home-style recipes
using fresh ingredients.</p>
    <p className='text-center'><h3>BAKED WITH LOVE</h3>Our products are based on
traditional home-style recipes
using fresh ingredients.</p>
</div>
<div className='simg'>
    <img className='img-fluid object-fit-cover' src={front} alt=""  />
</div>
<div className='para2 '>
    <p className='text-center'><h3>COMMITTED TO QUALITY</h3>From our ingredients to our
kitchen operations & guest services,
we always prioritize quality.</p>
        <p className='text-center'><h3>HONESTLY PRICED</h3>We constantly strive to offer the best
        products at the right prices.</p>
</div>
</div><div className='know d-flex justify-content-center text-center'><button  type="button" class="know-btn ">Know More</button></div></div>
    </div>
  )
}

export default Shop
import React from 'react'
import './Deliver.css';
import pack from "../../Compoments/images/gifts.webp";

const Deliver = () => {
  return (
   
        <div className='main1 '>
       
<div className="row mt-5 gift-hamper">
    <div className="gift-text col-12 col-sm-12 col-md-12 col-lg-6">
          <p className='pack'>Packed with love & <br/>
          all your favourites!</p>
          <p className='del-emoji'>🔷🔷🔷🔷</p>
         <p className='gift'>Now gift your loved ones our special hampers <br/> curated with our signature products.</p>
    <div className='view-more ms-0'><button  type="button" className="btn ">View More</button></div>
    </div>

    <div className="gift-img col-6 col-sm-12 col-lg-6 packing ">
    <img className='hamper-img img-fluid ' src={pack} alt="" height={400} width={500} />
    </div>
</div>
       
        
        </div>
   
  )
}

export default Deliver  
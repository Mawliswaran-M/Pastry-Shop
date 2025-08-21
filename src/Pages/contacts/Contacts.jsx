import React from 'react'
import './Contact.css'
import logo from '../../Compoments/images/logo.png'
const Contacts = () => {
  return (
    <div className=" my-5 contact-page">
       <h3 className='text-center'>
          Contact Us
          <p className='text-center'>🔷🔷🔷🔷</p>
        </h3>
      <div className="contact-info d-flex justify-content-around row">
        <div className="col-md-3 contact-logo">
          <img src={logo} alt="" className='logo-img' />
        </div>
        {/* Contact Info */}
        <div className="col-md-5 contact-shop ">
        <div className='h4p'>
            <h4>Donuts & Cupcakes</h4>
          <p><strong>Address:</strong> 123 Donuts & Cupcakes, Coimbatore</p>
          <p><strong>Phone:</strong> (+91) 96456-7890</p>
          <p><strong>Email:</strong> contact@donutsandcupcakes.com</p></div>
        </div>

        {/* Contact Form */}
        <div className="col-md-4">
          <form>
            <div className="form-group mb-3">
              <label htmlFor="name">Name</label>
              <input type="text" className="form-control" id="name" required />
            </div>
            <div className="form-group mb-3">
              <label htmlFor="email">Email</label>
              <input type="email" className="form-control" id="email" required />
            </div>
            <div className="form-group mb-3">
              <label htmlFor="message">Message</label>
              <textarea className="form-control" id="message" rows="4" required></textarea>
            </div>
            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Contacts
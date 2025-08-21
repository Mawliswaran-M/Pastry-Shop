import React, { useContext } from 'react'
import {CartContext} from './Cart';
import './cart.css'
const CartPage = () => {

    const{
        cart ,  removeFromCart  , increaseQuantity , decreaseQuantity , placeOrder, calculateTotal
    } = useContext(CartContext);

  return (
    <div>
        <div className="row cart-list row d-flex ">
            
            <div className="col"></div>
            <div className="col"></div>
            <div className="col"></div>
        </div>


        <ul className='cart-list row d-flex  justify-content-around p-0'>
            {cart.map((item,index) => (
                <li key={index} className='cart-item ms-0 col-3 d-flex '>
                    <img src={item.image} alt={item.name} height={200} width={200} className='cart-image ms-0' />
                    <div className="cart-details ms-3">
                        <h4>{item.name}</h4>
                        <div className="quantity-control">
                            <button onClick={() => decreaseQuantity(item.name)}>-</button>
                            <span>{item.quantity}</span>
                            <button onClick={() => increaseQuantity(item.name)}>+</button>
                        </div>
                        <p>Price: {item.price}</p>
                        <button className='remove-btn' onClick={() => removeFromCart(item.name)}>Remove</button>
                    </div>
                </li>
            ))}
        </ul>
        <div className='cart-total'>
            <h3>Total Amount: ₹{calculateTotal().toFixed(2)}</h3>
            <button className='checkout-btn' onclick={placeOrder}>Place Order</button>
        </div>
    </div>
  )
}

export default CartPage
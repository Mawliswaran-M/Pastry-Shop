import { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({children}) =>{
    const [cart,setCart] = useState([]);

    const addToCart = (item) => {
        const existingItem = cart.find((cartItem) => cartItem.name === item.name);

        if(existingItem){
            setCart((prevCart)=>
            prevCart.map((cartItem)=> cartItem.name === item.name
        ? {...cartItem, quantity: cartItem.quantity + 1} : cartItem
        )
    );
    } else {
        setCart((prevCart) => [...prevCart,{...item, quantity: 1}]);
    }
    };

    const increaseQuantity = (itemName) => {
        setCart((prevCart) => 
        prevCart.map((item) =>
        item.name === itemName ? {...item , quantity: item.quantity+1}: item
        )
    );
    };

    const decreaseQuantity = (itemName) => {
        setCart((prevCart) => 
            prevCart.map((item) =>
            item.name === itemName ? {...item, quantity: item.quantity - 1}: item
        )
        .filter((item => item.quantity > 0))
    );
    };

    const removeFromCart = (itemName) => {
        setCart((prevCart) => prevCart.filter((item) => item.name !== itemName));
    };

    const placeOrder = () => {
        if (cart.length === 0) {
            alert("your cart is empty. Add items before placing an order");
            return;
        }

        const confirmed = window.confirm ("Are you sure you want to place the order?");
        if(confirmed){
            setCart([]);
            alert("Order Placed Successfully");
        }
    };

        const calculateTotal = () => {
            return cart.reduce((total, item) => {
                const price = parseFloat(item.price.replace('₹', ''));
                return total + price * item.quantity;
            },0);
        };
    return (
        <CartContext.Provider value = {{cart        , addToCart , removeFromCart , increaseQuantity , decreaseQuantity , placeOrder, calculateTotal}}>
            {children}
        </CartContext.Provider>
    );
};
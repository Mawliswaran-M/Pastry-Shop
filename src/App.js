import 'bootstrap/dist/css/bootstrap.min.css';

import './App.css';
// import Hero from './Pages/Hero/Hero';
// import Deliver from './Pages/Delivery/Deliver';
// import Navbar from './Pages/nav-bar/Navbar';
import Signature from './Pages/sign/Signature';
// import Shop from './Pages/store/Shop';

import Cake from './Pages/cakes/Cake';
import { Route, Routes } from 'react-router-dom';
import Home from './Pages/Home/Home';
import Cookie from './Pages/Cookies/Cookie';
import Desserts from './Pages/Desserts/Desserts';
import Pastry from './Pages/pastries/Pastry';
import About from './Pages/About us/About';
import Contacts from './Pages/contacts/Contacts';
import { CartProvider } from './Pages/Cart/Cart';
import CartPage from './Pages/Cart/CartPage';

// import Teatime from './Pages/tea time/Teatime';



function App() {
  return (
  <div className='app1'>
  {/* <CartProvider> */}
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/cakes' element={<Cake/>}/>
      <Route path='/cookies' element={<Cookie/>}/>
      <Route path='/desserts' element={<Desserts/>}/>
      <Route path='/pastry' element={<Pastry/>}/>
      <Route path='/Products' element={<Signature/>}/> 
      <Route path='/About' element={<About/>}/> 
      <Route path='/contact' element={<Contacts/>}/>
      <Route path='/cart' element={<CartPage/>}/>
    </Routes>
  {/* </CartProvider> */}
    
    
   

 
  </div>
  );
}

export default App;

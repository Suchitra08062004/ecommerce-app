import './App.css'
import StoreNavbar from './Components/Navbar/Navbar'
import Home from './Pages/Home/Home'
import Product from './Pages/Product/Product'
import Cart from './Pages/Cart/Cart'
import {Routes,Route} from 'react-router-dom';
import MyCart from './Pages/Cart/MyCart';
import { useState } from "react";



function App() {
  const [cart, setCart] = useState([]);
  
const addToCart = (product) => {
    setCart(prevCart => {
      console.log("Cart before:", prevCart);
      console.log("Adding:", product);
      return [...prevCart, product];
    });
  };

  return (
    <div style={{overflow:"hidden"}}>
      <StoreNavbar/>
      <Routes>
         <Route path='/' element={< Home/>}/>
          <Route
        path="/product/:id"
        element={<Product addToCart={addToCart} />}
      />
        {/* <Route path='/product/:id' element={<Product/>}/> */}
        <Route path="/" element={<Product addToCart={addToCart} />} />
        <Route
       path="/MyCart"
       element={<Cart cart={cart} />}
        />
      </Routes>
      {/* <Product/> */}
      {/* <Home/> */}
    </div>
  )
}

export default App
 
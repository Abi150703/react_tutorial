import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route,Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import Cart from "./components/Cart";
import Home from "./components/Home";
import Order from "./components/Order";
import Hero from "./components/Hero";
import 'bootstrap/dist/css/bootstrap.min.css';



function App() {
   const [state, setState] = useState([])
   const [cart, setCart] = useState([])
   const[order,setOrder] = useState([])

   const navigate =useNavigate();
   function gotoHome(){
    navigate("/Home")
   }
   function gotoCart(){
    navigate("/Cart")
   }


  return (
     <>
     <div className='navigate-button'>
      <button onClick={gotoHome}>go to home</button>
      <button onClick={gotoCart}>go to cart</button>
      </div>
     <Routes>
      <Route path='/Home' element={<Home state={state} setState={setState} cart={cart} setCart={setCart}/>}></Route>
      <Route path='/Cart' element={<Cart cart={cart} setCart={setCart} setOrder={setOrder}/>}></Route>
      <Route path='/Order' element={<Order order={order} setOrder={setOrder}/>}></Route>
 
     </Routes>
     </>
  );
}


export default App;


/* function gotoHome(){
     navigate("/Home")
}
 function gotoCart(){
      navigate("./Cart")
    }*/


       /*<BrowserRouter>
    <Link to="/Home">Home</Link>  {" | "}
    <Link to="/Cart">cart</Link>
    <Routes>
       <Route  path='/Home'element={<Home />}></Route>
       <Route path='/Cart'element={<Cart/>}></Route>
     </Routes>
   </BrowserRouter>
    
   <button onClick={gotoHome}>
      click here to reach home
   </button>
   <button onClick={gotoCart}>
    click here to reach cart
   </button>

<>
   <Routes>
       <Route  path='/Home'element={<Home />}></Route>
       <Route path='/Cart'element={<Cart/>}></Route>
     </Routes>
     </>*/
  

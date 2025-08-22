import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";


export default function Cart({ cart, setCart ,setOrder}) {
    console.log(cart)
    const navigate =useNavigate()



function orderClick(e){
    console.log(e.target.value)
  const ordersid=Number(e.target.value)
  const list= cart.find((item)=>
   item.id==ordersid)

  if(list){
     setOrder((prev)=>[...prev,list]) 
     setCart((prev) => prev.filter((item) => item.id !== ordersid));
     navigate("/Order")
  }
}

    return (
        <>
            <h2>Cart Items:</h2>
            <ul className="upper">
                {
                cart.length === 0 ? ( <li>No items in cart</li>) : (cart.map((item) =>
                    <div className='containercart'>
                        <img width="100px" height="100px" src={item.image} />
                            <ul>
                            <li> {item.title} </li>
                            <li>{item.price}</li>
                            </ul>
                            <button value={item.id} onClick={orderClick}>place order</button>
                    </div>
                    ))
               }
            </ul>
        </>
    );
}
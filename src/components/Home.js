import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Hero from "./Hero"




export default function Home({state,setState,cart,setCart}) {


  const[products,setProducts] = useState([])
  const[search, setSearch] = useState("")

  const navigate= useNavigate()



  /*useEffect(()=>{
    axios.get("https://fakestoreapi.com/products")
    .then(res=>setState(res.data))
    .then(res=>console.log(res.data))
    .catch(error=>console.log(error))
  },[])*/


  useEffect(() => {
    const getFunction = async () => {
      try {
        const response = await axios.get("https://fakestoreapi.com/products")
        setState(response.data)
        setProducts(response.data)
      }
      catch (error) {
        console.log(error) 
       }
    }
    getFunction();
  }, [])


  function changeWord(e){
    /* console.log(e.target.value)*/
     const value = e.target.value
     setSearch(value)  
  }

  useEffect(()=>{
   if(search.trim().toLowerCase()===""){
    setProducts(state)
   }
  },[search])


  function handleClick(){
    const term = search.trim().toLowerCase();
    if (term===""){
      setProducts(state)
    }
    else{
    const result =state.filter((item)=>
       item.title.toLowerCase().startsWith(term) ||
       String(item.price).includes(term)   
    );
    if(result.length===0){
      setProducts([])
    }
    else{
      setProducts(result)
    }  
    }
  }


    function listenClick(e) {
         /* console.log(e.target.value)*/
          const idd = Number(e.target.value)
          const final = state.find((item) =>
              item.id == idd);
          if(final){
          setCart((prev)=>[...prev,final])
          }
      }



    function imageClick(e){
    console.log(e.target.dataset.id)
      
      const imageid=Number(e.target.dataset.id)
      console.log(imageid)
      const sol=state.find((item)=>
      item.id==imageid);
      console.log("clicked")
      console.log(sol)

      if(sol){
        setCart((prev)=>[...prev,sol])
        navigate("/Cart")
      }

    }
      

  
  return (
    
    <div className="App">

      <div className='header' >
         <input type='text' placeholder='search products...' onChange={changeWord}/>
         <button onClick={handleClick}>search</button>
        
      </div>

      <div className='heroheader'>
        {search ==="" && <Hero/>}
      </div>
      
      <div className='main-container'>
        {(products.length===0)?
        <p>no record found</p>:
        products.map((e) =>
          <div className='container' onClick={imageClick} data-id={e.id} key={e.id}>
            <img width="100px" height="100px" src={e.image} onClick={imageClick} data-id={e.id}/>
            <ul>
              <li > {e.title} </li>
              <li >{e.price}</li>
            </ul>
            <button value={e.id} className='cart-button' onClick={listenClick}>Add to cart</button>
          </div> 
          )}
        
      </div>
    </div>
   
  );
}




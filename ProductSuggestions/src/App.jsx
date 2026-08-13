
import { useState } from "react";
import { useEffect } from "react";
import ProductsExplorer from "../components/productsexplorer"

import axios from "axios"

const getproduct = async () => {
  let result=[];
  const url = "https://fakestoreapi.com/products"
  try {
    return [...(await axios.get(url)).data]
  }
  catch (error) {
    if (error.response) {
      result = error.response.status
      console.log(result);
    } else if (error.request) {
      result = error.request.status
      console.log(result);
    } else {
      result = error.status
      console.log(result);
    }
    result = error.status;
    console.log(result);
  }
}
/* [{
  id: 1,
  title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
  price: 109.95,
  description: "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
  category: "men's clothing",
  image:"https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
  rating: {
    rate: 3.9,
    count: 120
  }
}]; */

function App() {
  const [products,setproducts]=useState([]);
  useEffect(() => {
    getproduct().then((result)=>
      setproducts(result),
      ()=>setproducts([]))  
  }, [])
  
  return (
    <>
      <ProductsExplorer products={products} />
    </>
  )
}

export default App

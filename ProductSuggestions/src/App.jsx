
import { useState } from "react";
import { useEffect } from "react";
import ProductsExplorer from "../components/productsexplorer"

import axios from "axios"

const getproduct = async () => {
  //const result=[];
  const url = "https://fakestoreapi.com/products"
  try {
    const response = await axios.get(url)
    return response.data
  }
  catch (error) {
    /* if (error.response) {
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
    console.log(result); */
    throw new Error(error.status);

    error.status;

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
  const [products, setproducts] = useState(null);
  const [isloading, setisloading] = useState(true)
  const [categories, setcategories] = useState(() => (new Set()).add("all"))
  useEffect(() => {
    getproduct().then((result) => {
      setproducts(result)
      setisloading(false)
    },
      (error) => {
        setproducts(null)
        console.log("myerror:", error)
      })
  }, [])
  useEffect(() => {
    setcategories((categories)=>products?.forEach(product => categories.add(product.category))??categories)
    console.log("categoris:", categories)
  }, [products])

  
  if (isloading) return <div>product is loading...</div>

  return (
    <>
    
      <ProductsExplorer products={products} />
    </>
  )
}

export default App

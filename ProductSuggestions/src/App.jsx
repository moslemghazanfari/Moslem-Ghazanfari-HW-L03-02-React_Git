import axios from "axios"
import ProductsExplorer from "../components/productsexplorer"


const getproduct = async () => {
  let result=0;
  const url = "https://fakestoreapi.com/products"
  try {
    const response = await axios.get(url)
    products.push(...response.data)
    //console.log()
    localStorage.setItem("Products", JSON.stringify(products))
    categories.add(...products.map((product) => product.category))
    //console.log("getproducts", products[0]);
  }
  catch (error) {
    if (error.response) {
      result = error.response.status
      console.error(result);
    } else if (error.request) {
      result = error.request.status
      console.error(result);
    } else {
      result = error.status
      console.error(result);
    }
    result = error.status;
    console.error(result);
  }
}
const products = []
const categories = new Set()
function App() {
  products.push(...JSON.parse(localStorage.getItem("Products") ?? "[]"))
  if (products.length == 0)
    getproduct()
  else
    categories.add(...products.map((product) => product.category))
    console.log('localstorage:', products[0]);

  return (
    <>
      <ProductsExplorer products={products}/>
    </>
  )
}

export default App

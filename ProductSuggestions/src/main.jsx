import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import "./index.css"

/* const products = []
const categories = new Set()
products.push(...JSON.parse(localStorage.getItem("Products") ?? "[]"))
  if (products.length == 0)
    getproduct()
  else
    categories.add(...products.map((product) => product.category))
    console.log('localstorage:', products[0]);
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)


import { useState } from "react";
import { useEffect } from "react";
import ProductsExplorer from "../components/productsexplorer"
import CategorySelect from "../components/categoryselect";

function App({products,categories}) {
  const [categoryselected, setcategoryselected] = useState("all")
  console.log("inapp",categoryselected);     
  return (
    <>
<div>

      <CategorySelect  value={categoryselected}  oncatChange={(e) => {
            console.log("onchenge:", e.target.value)
            setcategoryselected(e.target.value)
        }} categoris={[...categories]} />
      <ProductsExplorer products={products} category={categoryselected} />
</div>
      
    </>
  )
}

export default App

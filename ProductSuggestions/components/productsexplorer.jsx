import react from "react";
import { useState } from "react";
import ProductIcon from "./producticon"


export default function ProductsExplorer({products,category}) {
   // const [selected, setselected] = useState(null)
    if(category!="all")
    products=products.filter(product=>product.category==category)
    console.log("inexplorer:", category)
    return (<div className="grid grid-cols-3" >
        {
            products?.map((product) => <ProductIcon key={product.id} product={product} products={products} /* onClick={setselected(product)} */ />)
        }
    </div>)
}
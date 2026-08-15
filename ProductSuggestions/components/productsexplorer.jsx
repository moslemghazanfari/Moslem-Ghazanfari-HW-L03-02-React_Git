import react from "react";
import { useState } from "react";
import ProductIcon from "./producticon"


export default function ProductsExplorer({products}) {
    const [selected, setselected] = useState(null)
    return (<div className="grid grid-cols-3" >
        {
            products.map((product) => <ProductIcon key={product.id} product={product} products={products} onClick={setselected(product)}/>)
        }
    </div>)
}
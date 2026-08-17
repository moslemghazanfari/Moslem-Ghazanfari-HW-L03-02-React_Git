import react from "react";
import { useState } from "react";
import ProductItem from "./productitem"


export default function ProductsExplorer({products,category}) {
    const [selected, setselected] = useState(category)
    if(category!="all")
    products=products.filter(product=>product.category==category)
    return (<div className="grid grid-cols-3" >
        {
            products?.map((product) => <ProductItem onitemClick={(product)=>{
        console.log("inexplprerevent:", product)
        setselected(product)}} key={product.id} product={product} products={products} />)
        }
    </div>)
}
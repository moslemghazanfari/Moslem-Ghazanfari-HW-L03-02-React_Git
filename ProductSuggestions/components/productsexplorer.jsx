import react from "react";
import ProductIcon from "./producticon"


export default function ProductsExplorer({products}) {
    //const [products, setproducts] = useState(props)
    return (<div className="grid grid-cols-3" >
        {
            products.map((product) => <ProductIcon key={product.id} product={product} products={products} />)
        }
    </div>)
}
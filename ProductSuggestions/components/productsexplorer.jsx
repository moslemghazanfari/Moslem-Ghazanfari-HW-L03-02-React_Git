import react from "react";
import ProductIcon from "./producticon"
//import "../src/index.css"

export default function ProductsExplorer({ products }) {
    //const [products, setproducts] = useState(props)
    return (<div className="grid grid-cols-3" >
        {
            products.map((product) => <ProductIcon key={product.id} product={product} />)
        }
    </div>)
}
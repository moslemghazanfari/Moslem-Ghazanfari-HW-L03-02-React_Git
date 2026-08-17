import  react  from "react";
//import ProductsExplorer from "./productsexplorer";
//import "../src/index.css"
export default function ProductItem({onitemClick,product,products}) {

return(
    <div value="2" onClick={onitemClick} className="box-border m-1.5 p-3 text-center overflow-hidden max-w-64 bg-slate-200 border border-black grid grid-cols-2 gap-1 justify-center hover:border-amber-400 hover:border-2 hover:cursor-pointer">
        <h3 className="col-span-2">{product.title}</h3>
        <img className="col-span-2 w-fit h-fit" src={product.image} alt="Imageicon"/>
        <p>${product.price}</p>
    </div>
)    
}
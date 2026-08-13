import  react  from "react";
//import "../src/index.css"
export default function ProductIcon({product}) {
return(
    <div className="m-1.5 text-center overflow-hidden max-w-64 bg-slate-200 border border-black p-2 grid grid-cols-2 gap-1 justify-center">
        <h3 className="col-span-2">{product.title}</h3>
        <img className="col-span-2 w-fit h-fit" src={product.image} alt="Imageicon"/>
        <p>${product.price}</p>
    </div>
)    
}
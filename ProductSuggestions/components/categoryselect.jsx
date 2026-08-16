import { useState } from "react"

const CategorySelect = ({ value, oncatChange, type, categoris }) => {

   /// categoris = [...categoris]
    console.log("inselect",categoris)

    return (
        <div>
            <select value={value} onChange={oncatChange} type={type}>
                {
                    categoris.map((category, index) => <option key={index} value={category}>{category}</option>)
                }
            </select>
        </div>



    )
}

/*  */

export default CategorySelect
import React from 'react'


import { useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { womanData } from '../data/woman'
import { useCart } from '../components/context/CardContext'




const  WomanSingle =() =>{

    const {id} = useParams();

    const {addToCart} = useCart()

 
    const product = womanData.find((item) => item.id === id)

    

    return (
       <>
       <Navbar />
       <div className="ind-section">
        <div className="ind-imag">
            <img src={product.image} alt="" />
        </div>
        <div className="ind-details space">
            <div className="ind-company">
                <h2>{product.brand}</h2>
            </div>
            <div className="ind-model">
            <h3>{product.model}</h3>
        </div>
        <div className="ind-price">
            <h2>{product.price}</h2>
        </div>
        <div className="ind-desc">
            <p>
               {product.description}
            </p>
        </div>
        <button onClick={()=>addToCart(product)}>Add to cart</button>
        </div>
       </div>
       </>
       
    )
}

export default WomanSingle

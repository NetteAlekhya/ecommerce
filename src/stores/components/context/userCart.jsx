import React from 'react'
import { useCart } from './CardContext'
import Navbar from '../Navbar'



const UserCart =()=> {

    const {cartItems, removeFromCart} = useCart()
    console.log(cartItems)

    return (
       <>
       <Navbar />
       <div>
        <div className="y-cart">Your Cart</div>
        {cartItems.length ===0 ?
        (<p className='empty'>Your Cart is Empty</p>):
         <div>
            {cartItems.map((item)=>{
                return(
                  <div className="cart-section">
                     <div className="cart-img">
                            <img src={item.image} alt="" />
                    </div>
                    <div className="cart-details">
                        <h3> {item.product} </h3>
                        <h2> {item.price} </h2>
                        <h3>{item.model}</h3>
                    </div>
                    <button className='removebtn' onClick={() => removeFromCart(item)}>Remove</button>
                  </div>
                )
            })}
        </div>
        }
       </div>
            
       </>
    )
}

export default UserCart

import React from 'react'
import { menData } from '../data/men'
import { Link } from 'react-router-dom'



const Men =()=> {
     const firstFiveImages = menData.slice(0,5)
   return (
        <>
        <div className="titlePro">
            <h1>Mens Wear</h1>
        </div>
        
        <div className='proSection'>
            {
                firstFiveImages.map((item)=>{
                    return(
                        <div className='imgBox'>
                           <Link to='/men'>
                            <img className="proImage" src={item.image} alt="" />
                            </Link>
                        </div>
                    )
                })
            }
        </div>
        </>
    )
}

export default Men

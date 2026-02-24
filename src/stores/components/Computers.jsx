import React from 'react'
import { computerData } from '../data/computers'
import { Link } from "react-router-dom";



const Computer =()=> {
     const firstFiveImages = computerData.slice(0,5)
   return (
        <>
        <div className="titlePro">
            <h1>Computers</h1>
        </div>
        
        <div className='proSection'>
            {
                firstFiveImages.map((item)=>{
                    return(
                        <div className='imgBox'>
                          <Link to ='/computers'>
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

export default Computer

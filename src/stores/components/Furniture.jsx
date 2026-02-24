import React from 'react'
import { furnitureData } from '../data/furniture'
import { Link } from 'react-router-dom'

const Furniture =() => {
    const firstFiveImages = furnitureData.slice(0,5)
    return (
        <>
        <div className="titlePro">
            <h1>Furniture</h1>
        </div>
        
        <div className='proSection'>
            {
                firstFiveImages.map((item)=>{
                    return(
                        <div className='imgBox'>
                          <Link to='/furniture'>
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

export default Furniture

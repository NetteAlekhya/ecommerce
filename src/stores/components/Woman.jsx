import React from 'react'
import { womanData } from '../data/woman'
import { Link } from 'react-router-dom'



const Woman = () => {
     const firstFiveImages = womanData.slice(0,5)
   return (
        <>
       <div className="titlePro">
        <h1>Womans Wear</h1>
       </div>
        <div className='proSection'>
            {
                firstFiveImages.map((item)=>{
                    return(
                        <div className='imgBox'>
                           <Link to='/fridge'>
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

export default Woman

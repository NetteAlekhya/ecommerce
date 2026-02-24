import React from 'react'
import { watchData } from '../data/watch'
import { Link } from 'react-router-dom'



const watch =()=> {
     const firstFiveImages = watchData.slice(0,5)
   return (
        <>
        <div className="titlePro">
            <h1>Watches</h1>
        </div>
        
        <div className='proSection'>
            {
                firstFiveImages.map((item)=>{
                    return(
                        <div className='imgBox'>
                           <Link to='/watch'>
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

export default watch

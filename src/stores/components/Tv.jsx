import React from 'react'
import { Link } from 'react-router-dom'
import { tvData } from '../data/tv'

const Tv =()=> {
     const firstFiveImages = tvData.slice(0,5)
   return (
        <>
        <div className="titlePro">
            <h1>TV</h1>
        </div>
      
        <div className='proSection'>
            {
                firstFiveImages.map((item)=>{
                    return(
                        <div className='imgBox'>
                            <Link  to='/tv'>
                             <img className='proImage' src={item.image} />
                            </Link>
                        </div>
                    )
                })
            }
        </div>
        </>
    )
}

export default Tv

import React from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import LandingPage from './stores/pages/LandingPage'
import MobilePage from './stores/pages/MobilePage'
import CompPage from './stores/pages/CompPage'
import WatchPage from './stores/pages/WatchPage'
import MenPage from './stores/pages/MenPage'
import WomanPage from './stores/pages/WomanPage'
import FurniturePage from './stores/pages/FurniturePage'
import AcPage from './stores/pages/AcPage'
import KitchenPage from './stores/pages/KitchenPage'
import FridgePage from './stores/pages/FridgePage'
import MobileSingle from './stores/single/MobileSingle'
import ComputerSingle from './stores/single/ComputerSingle'
import FurnitureSingle from './stores/single/FurnitureSingle'
import KitchenSingle from './stores/single/KitchenSingle'
import AcSingle from './stores/single/AcSingle'
import MenSingle from './stores/single/MenSingle'
import WatchSingle from './stores/single/WatchSingle'
import WomanSingle from './stores/single/WomanSingle'
import FridgeSingle from './stores/single/FridgeSingle'
import TvSingle from './stores/single/TvSingle'
import BooksPage from './stores/pages/BooksPage'
import BooksSingle from './stores/single/BooksSingle'
import UserCart from './stores/components/context/userCart'







const App =() => {
  return (  
    <div>
      <Routes>
         <Route path='/' element = { <LandingPage />}/>
        <Route path= '/kitchen' element = {<KitchenPage />} />
        <Route path='/mobiles' element= {<MobilePage />} />
        <Route path='/computers' element= {<CompPage />} />
        <Route path='/watch' element= {<WatchPage />} />
        <Route path='/fridge' element={<FridgePage />} />
        <Route path='/men' element= {<MenPage />} /> 
        <Route path='/woman' element= {<WomanPage />} />             
        <Route path='/furniture' element= {<FurniturePage />} />             
        <Route path='/ac' element= {<AcPage />} /> 
        <Route path='/tv' element={<AcPage />}/>
        <Route path='/books' element={<BooksPage />}/>
      

             <Route path='/mobiles/:id' element={<MobileSingle />}/>
             <Route path='/ac/:id' element = {<AcSingle />} />
      <Route path='/computers/:id' element = {<ComputerSingle />} />
      <Route path='/furniture/:id' element = {<FurnitureSingle />} />
      <Route path='/kitchen/:id' element = {<KitchenSingle />} />
      <Route path='/men/:id' element = {<MenSingle />} />
      <Route path='/watch/:id' element = {<WatchSingle />} /> 
      <Route path='/woman/:id' element = {<WomanSingle />} />
      <Route path='/fridge/:id' element = {<FridgeSingle />} />
      <Route path='/books/:id' element ={<BooksSingle/>}/>
      <Route  path='/tv/:id' element={<TvSingle />}/>
     

        <Route path='/cart' element={<UserCart />}/>
      </Routes>
     
    </div>
  )
}

export default App

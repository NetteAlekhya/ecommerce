import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { CartProvider } from './stores/components/context/CardContext'



createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <StrictMode>
         <CartProvider>
             <App />
          </CartProvider> 
  </StrictMode>
  </BrowserRouter>
  
)

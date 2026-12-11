import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import StronaGlowna from './strony/StronaGlowna.jsx'
import SzczegolyFilmu from './strony/SzczegolyFilmu.jsx'
import Biblioteka from './strony/Biblioteka.jsx'


const router = createBrowserRouter([
  {
    path: '/',
    element: <StronaGlowna />
  },
  {
    path: '/film/:id',
    element: <SzczegolyFilmu />
  },
  {
    path: '/biblioteka',
    element: <Biblioteka />
  }
])


createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router} />
  </StrictMode>,
)

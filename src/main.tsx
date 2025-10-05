import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import RootLayout from './routes/RootLayout'
import Home from './routes/Home'
import Scents from './routes/Scents'
import CustomBlend from './routes/CustomBlend'
import Studio from './routes/Studio'
import About from './routes/About'
import Contact from './routes/Contact'

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/scents', element: <Scents /> },
      { path: '/custom-blend', element: <CustomBlend /> },
      { path: '/studio', element: <Studio /> },
      { path: '/about', element: <About /> },
      { path: '/contact', element: <Contact /> },
    ],
  },
])

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)

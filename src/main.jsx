import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Root from './components/Root/Root';
import Home from './components/Home/Home';
import ErrorPage from './components/ErrorPage/ErrorPage';
import ProductDetails from './components/ProductDetails/ProductDetails';
import Dashboard from './components/Dashboard/Dashboard';
import Statistics from './components/Statistics/Statistics';
const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    errorElement:<ErrorPage></ErrorPage>,
    children :
    [
      {
        path:'/',
        element:<Home></Home>
      },
      {
        path:'products/:productId',
        element:<ProductDetails></ProductDetails>,
        loader : ()=> fetch(`/products.json`)
      },
      {
        path:'/dashboard',
        element:<Dashboard></Dashboard>,
        loader : ()=> fetch(`/products.json`)
      },
      {
        path:'/Statistics',
        element:<Statistics></Statistics>,
        loader : ()=> fetch(`/products.json`)
      },
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)

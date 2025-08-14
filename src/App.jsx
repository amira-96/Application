import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import AuthLayout from './Layouts/AuthLayout'
import MainLayout from './Layouts/MainLayout'
import LoginPage from './Pages/LoginPage'
import RegisterPage from './Pages/RegisterPage'
import FeedPage from './Pages/FeedPage'
import PostDetailsPage from './Pages/PostDetailsPage'
import NotFoundPage from './Pages/NotFoundPage'
import ProfilePage from './Pages/ProfilePage'
import ProtectedRout from './ProtectedRout/ProtectedRout'
import ProtectedAuthRout from './ProtectedRout/ProtectedAuthRout'

function App() {
  const router =createBrowserRouter([
    {
      path:'',element:<AuthLayout/>,children:[
        {path:'login',element:<ProtectedAuthRout> <LoginPage/></ProtectedAuthRout>},
        {path:'register',element:<ProtectedAuthRout> <RegisterPage/></ProtectedAuthRout> }
      ]
    },
    {
      path:'',element:<MainLayout/>,children:[
         {index:true,element:<ProtectedRout> <FeedPage/></ProtectedRout>},
      {path:'post-details/:id',element:<ProtectedRout> <PostDetailsPage/></ProtectedRout>},
      {path:'profile',element:<ProtectedRout><ProfilePage/></ProtectedRout>},
      {path:'*',element:<NotFoundPage/>}
    ]
      
    }
  ])


  return (
    <>
        <RouterProvider router={router} />    
       

    </>
  )
}

export default App

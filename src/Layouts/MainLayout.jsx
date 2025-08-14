import { Navbar } from '@heroui/react'
import React from 'react'
import { Outlet } from 'react-router-dom'
import CustomNavbar from '../Components/CustomNavbar'
export default function MainLayout() {
  return (
    <div>
      <CustomNavbar/>
      <div className="container">
      <Outlet/>

      </div>
      
    </div>
  )
}

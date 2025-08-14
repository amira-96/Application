import { Navbar } from '@heroui/react'
import React from 'react'
import { Outlet } from 'react-router-dom'
import CustomNavbar from '../Components/CustomNavbar'

export default function AuthLayout() {
  return (
    <div>
      {/* <CustomNavbar/> */}
      <Outlet/>
    </div>
  )
}

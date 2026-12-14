import { NavBarComponent } from '@/component/navbar/page'
import React from 'react'

export const UserLayout = ({children}) => {
  return (
    <div>
     <NavBarComponent/> 
      {children}
     
      </div>
  )
}

import React from 'react'
import getCookie from 'js-cookie';
import { Navigate } from 'react-router-dom';
import { Outlet } from 'react-router-dom';

const PrivateRoutes = () => {
    let cookieVal = getCookie.get('myToken')
  return (
    cookieVal ?  <Outlet/> : <Navigate to='/login'/> 
  )
}

export default PrivateRoutes
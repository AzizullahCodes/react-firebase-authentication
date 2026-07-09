import React, { useEffect, useState } from "react";
import getCookie from 'js-cookie';
import { Link } from "react-router-dom";
import Cookies from "js-cookie";
const Navbar = ()=>{
    const logoutHandler = ()=>{
        Cookies.remove('myToken')
        window.location.reload()
    }
   
    return(
        <>
       
          <ul><li><Link to='/'>Home</Link></li>
            <li><Link to='/about'>About</Link></li>
            <li><Link to='/contact'>Contact</Link></li>
            {/* <li><Link to='/logoutPage'>logout</Link></li> */}
            <li><Link to='/profile'>profile</Link></li>
            <li><button onClick={logoutHandler}>logout</button></li>
            </ul>
            
        
        </>
    )
}
export default Navbar;
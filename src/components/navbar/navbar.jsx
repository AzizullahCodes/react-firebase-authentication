import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Cookies from "js-cookie";
import { getAuth , signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
const Navbar = ()=>{
    const navigate = useNavigate();
    const logoutHandler = async()=>{
        try{
            const auth = getAuth();
            await signOut(auth);
        Cookies.remove('myToken');
        navigate('/login')
       
        }
        catch(error){
            console.log(error)
        }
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
import React, { useEffect, useState } from "react";
import getCookie from 'js-cookie';
import { Link } from "react-router-dom";
const Navbar = ()=>{
    // const cookieVal = getCookie.get('myToken')
    const [cookieVal,setCookie] = useState('')
    useEffect(()=>{
        let interval = setInterval(() => {
            setCookie(getCookie.get('myToken'))
           
            
        }, 1000);
        return ()=>clearInterval(interval)

    },[])
    return(
        <>
       {
         cookieVal ? <ul><li><Link to='/'>Home</Link></li>
            <li><Link to='/about'>About</Link></li>
            <li><Link to='/contact'>Contact</Link></li></ul>
            :
            <ul><li><Link to='/login'>Login</Link></li>
            <li><Link to='/signup'>Signup</Link></li></ul>
       }
        
        </>
    )
}
export default Navbar;
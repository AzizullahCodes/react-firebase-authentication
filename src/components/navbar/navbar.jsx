// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import Cookies from "js-cookie";
// import { getAuth , signOut } from "firebase/auth";
// import { useNavigate } from "react-router-dom";
// const Navbar = ()=>{
    // const navigate = useNavigate();
    // const logoutHandler = async()=>{
    //     try{
    //         const auth = getAuth();
    //         await signOut(auth);
    //     Cookies.remove('myToken');
    //     navigate('/login')
       
    //     }
    //     catch(error){
    //         console.log(error)
    //     }
    // }
   
//     return(
//         <>
       
//           <ul><li><Link to='/'>Home</Link></li>
//             <li><Link to='/about'>About</Link></li>
//             <li><Link to='/contact'>Contact</Link></li>
//             {/* <li><Link to='/logoutPage'>logout</Link></li> */}
//             <li><Link to='/profile'>profile</Link></li>
//             <li><button onClick={logoutHandler}>logout</button></li>
//             </ul>
            
        
//         </>
//     )
// }
// export default Navbar;




import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Cookies from "js-cookie";
import { getAuth , signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import "./navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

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
   

  return (
    <nav className="custom-navbar">

      <div className="custom-nav-container">

        {/* Logo */}
        <Link to="/" className="logo">
          Auth<span>Flow</span>
        </Link>

        {/* Hamburger */}
        <div
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Nav Links */}
        <ul className={`custom-nav-links ${menuOpen ? "show" : ""}`}>
          <li>
            <Link to="/">Home</Link>
          </li>

          <li>
            <Link to="/about">About</Link>
          </li>
          
           <li>
            <Link to="/contact">Contact</Link>
          </li>

          <li><Link to='/profile'>profile</Link></li>
         

          <div className="nav-buttons">
            

            <Link onClick={logoutHandler} className="logout-btn">
              logout
            </Link>
          </div>
        </ul>

      </div>
    </nav>
  );
};

export default Navbar;







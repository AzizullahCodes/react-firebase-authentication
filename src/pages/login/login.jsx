

// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import { signInWithEmailAndPassword } from "firebase/auth";
// import {auth} from "../../utils/firebaseConfiguration/firebase";
// import setCookie from 'js-cookie';
// // import './login.css'
// import { useNavigate } from "react-router-dom";
// import {
//   MDBBtn,
//   MDBContainer,
//   MDBRow,
//   MDBCol,
//   MDBCard,
//   MDBCardBody,
//   MDBInput,
//   MDBIcon
// }
// from 'mdb-react-ui-kit';

// const LogIn = ()=> {
    //     const [email,setEmail] = useState('');
    // const [password,setPassword] = useState('');
    // const navigation = useNavigate()
    // //signupHandler
    // const loginHandler = async ()=>{
    //     try{
    //         const saveUser = await signInWithEmailAndPassword(auth,email,password)
    //         alert('user has successfully loggedIn')
    //         console.log(saveUser)
    //         navigation('/')
    //         //get token
    //         const token = await saveUser?.user.getIdToken();
    //         // console.log(token) 
    //         //storing token in cookie
              
    //             setCookie.set('myToken',token,{expires: 3/24})

    //     }
    //     catch(error){
    //         console.log(error)
    //     }
    //     //clear input
    //     setEmail('');
    //     setPassword('')
    // }
//   return (
//     <MDBContainer fluid>

//       <MDBRow className='d-flex justify-content-center align-items-center h-100'>
//         <MDBCol col='12'>

//           <MDBCard className='bg-dark text-white my-5 mx-auto' style={{borderRadius: '1rem', maxWidth: '400px'}}>
//             <MDBCardBody className='p-5 d-flex flex-column align-items-center mx-auto w-100'>

//               <h2 className="fw-bold mb-2 text-uppercase">Login</h2>
//               <p className="text-white-50 mb-5">Please enter your login email and password!</p>

//               <MDBInput wrapperClass='mb-4 mx-5 w-100' labelClass='text-white' label='Email address' id='formControlLg' type='email' size="lg"
//               onChange={(e)=>setEmail(e.target.value)} value={email} autoComplete="new-email" style={{color:'white'}}/>
//               <MDBInput wrapperClass='mb-4 mx-5 w-100' labelClass='text-white' label='Password' id='formControlLg' type='password' size="lg"
//                onChange={(e)=>setPassword(e.target.value)} value={password} autoComplete="new-password" style={{color:'white'}}/>

//               <MDBBtn outline className='mx-2 px-5' color='white' size='lg'
//               onClick={loginHandler}>
//                 Login
//               </MDBBtn>

             

//               <div>
//                 <p className="mb-0">Don't have an account? <Link to='/signup' className="text-white-50 fw-bold">Sign Up</Link></p>

//               </div>
//             </MDBCardBody>
//           </MDBCard>

//         </MDBCol>
//       </MDBRow>

//     </MDBContainer>
//   );
// }

// export default LogIn;



//login.jsx
import React, { useRef, useState } from "react";
import { Link,useNavigate} from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import {auth} from "../../utils/firebaseConfiguration/firebase";
import setCookie from 'js-cookie';
import Swal from "sweetalert2";
import "./login.css";

const LogIn = () => {
      
            const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');
            const passRef = useRef(null)

    const navigation = useNavigate()
    //signupHandler
    const loginHandler = async ()=>{
        if(!email && !password){
           Swal.fire({
  title: "Please enter your login email and password!",
  icon: "warning",
})
return;
        }
        else{
          try{
            const saveUser = await signInWithEmailAndPassword(auth,email,password)
          Swal.fire({
      title: 'You have Logged In Successfully!',
      icon: 'success',
      draggable: true,
    
     
    })
            // console.log(saveUser)
            navigation('/')
            //get token
            const token = await saveUser?.user.getIdToken();
            // console.log(token) 
            //storing token in cookie
              
                setCookie.set('myToken',token,{expires: 3/24})

        }
        catch(error){
            console.log(error)
        }
        
        //clear input
        setEmail('');
        setPassword('')
        }
    }
  
    
  
//password handle funciton 
const passwordHandler = () => {
  if (passRef.current.type === "password") {
    passRef.current.type = "text"
  } else {
    passRef.current.type = "password"
  }
}
  return (
    <div className="login-container">
      <div className="login-card">

        <div className="logo">
          <div className="logo-circle"></div>
        </div>

        <h1>Welcome back</h1>
        <p className="subtitle">
          Enter your credentials to access your account.
        </p>
        <div className="login-form">

          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
                          onChange={(e)=>setEmail(e.target.value)} value={email} autoComplete="new-email"
            />
          </div>

          <div className="input-group">
            <label>Password</label>

            <div className="password-box">
              <input
                type="password"
                placeholder="Enter your password"
                onChange={(e)=>setPassword(e.target.value)} value={password} autoComplete="new-password"
            ref={passRef}
              />
              <span onClick={passwordHandler}>👁</span>
            </div>
          </div>

          <button className="login-btn" onClick={loginHandler}>
            Log in
          </button>

          <p className="signup-text">
            Don't have an account?
            <Link to='/signup' style={{textDecoration:'none'}}><span> Sign up</span></Link>
            
          </p>

        </div>

      </div>
    </div>
  );
};

export default LogIn;
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import {auth} from "../../utils/firebaseConfiguration/firebase";
import setCookie from 'js-cookie';
import { useNavigate } from "react-router-dom";
const LogIn = ()=>{
    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');
    const navigation = useNavigate()
    //signupHandler
    const loginHandler = async ()=>{
        try{
            const saveUser = await signInWithEmailAndPassword(auth,email,password)
            alert('user has successfully loggedIn')
            console.log(saveUser)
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
    return(
        <div>
            <h1>Login</h1>
            <input type="email" placeholder="Enter your email" autoComplete="new-email" 
            onChange={(e)=>setEmail(e.target.value)} value={email}/><br/>

            <input type="password" placeholder="Enter your password" autoComplete="new-password" 
            onChange={(e)=>setPassword(e.target.value)} value={password}/><br/>

            <button onClick={loginHandler}>login</button><br/>
            <p>Don't have an account<Link to='/signup'>signup</Link></p>
        </div>
    )
}
export default LogIn;
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { addDoc,collection } from "firebase/firestore";
import { db,auth } from "../../utils/firebaseConfiguration/firebase";
const Signup = ()=>{
    const [name,setName] = useState('');
    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');
    //signupHandler
    const signupHandler = async ()=>{
        try{
            const saveUser = await createUserWithEmailAndPassword(auth,email,password)
            alert('user has successfully saved in firebase')
            console.log(saveUser)
            //creating an object for storing  in data base
            let obj = {
                id : saveUser?.user?.uid,
                name : name,
                email : email,
                password :password
            }
            // console.log('obj is created ',obj) 
            //storing obj in firebase/firestore
            if(saveUser){
                const saveUser = await addDoc(collection(db,'usersCollection'),obj)
                console.log('saveUser in firestore ',saveUser)
            }

        }
        catch(error){
            console.log(error)
        }
        //clear input
        setName('');
        setEmail('');
        setPassword('')
    }
    return(
        <div>
            <h1>sign up</h1>
            <input type="text" placeholder="Enter your name" autoComplete="new-name" 
            onChange={(e)=>setName(e.target.value)} value={name}/>
            <br/>
            <input type="email" placeholder="Enter your email" autoComplete="new-email" 
            onChange={(e)=>setEmail(e.target.value)} value={email}/><br/>

            <input type="password" placeholder="Enter your password" autoComplete="new-password" 
            onChange={(e)=>setPassword(e.target.value)} value={password}/><br/>

            <button onClick={signupHandler}>sign up</button><br/>
            <p>Already have an account?<Link to='/login'>login</Link></p>
        </div>
    )
}
export default Signup;
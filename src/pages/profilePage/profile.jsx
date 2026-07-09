import {React,useEffect,useState} from 'react';
import { deleteUser } from 'firebase/auth';
import {auth} from "../../utils/firebaseConfiguration/firebase";
import Cookies from 'js-cookie';
import { useNavigate } from 'react-router-dom';


const Profile = () => {
    const navigation = useNavigate();
    const user = auth.currentUser;
    const [loading,setLoading] = useState(false);
    //deleteMyAccountHandler
    const deleteMyAccountHandler = async()=>{

        try{
            await deleteUser(auth.currentUser);
            Cookies.remove('myToken')
            navigation('/login')

        }
        catch(error){
            console.log(error)
        }
        finally{
            auth.signOut();
            Cookies.remove('myToken')
            navigation('/login')
        }

    }
    useEffect(()=>{
        console.log(user)
    },[])
  return (
    <div>
        <h2>My Profile</h2>
        <p>{user?.email}</p>
        <button onClick={deleteMyAccountHandler}>delete account</button>
    </div>
  )
}

export default Profile
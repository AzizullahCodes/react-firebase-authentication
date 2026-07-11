import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
const Contact = ()=>{
    const [users,setUsers] = useState([]);
    const [loading,setLoading] = useState(true)
    const [error,setError] = useState(null)
    const navigate = useNavigate()
    //apicalling function
    useEffect(()=>{
        const apiCallingFun = async()=>{
            const apiUrl = 'https://jsonplaceholder.typicode.com/users';
            try{
                const data = await fetch(apiUrl);
                const jsonData = await data.json();
                // console.log(jsonData)
                jsonData && setUsers(jsonData)

            }
            catch(error){
                console.log(error)
                setError('something went wrong while fetching users data')
            }
            finally{
                setLoading(false)
            }
        }
        apiCallingFun()

    },[])
    //viewUserHandler 
    const viewUserHandler = (itemInfo)=>{
        console.log(itemInfo)
        navigate(`/userDetailPage/${itemInfo.id}`)
    }

    
    return(
        <div>
            <h1>I am contact</h1>
            {loading && <h2>data is loading</h2>}
            {error && <h2>{error}</h2> }
            <div>
                <ul>
                    {
                        users?.map((item,index)=>{
                            return(<li key={index}>{item.name}  {item.email} <button onClick={()=>viewUserHandler(item)}>view user</button></li>)
                        })
                    }
                </ul>
            </div>
        </div>
    )
}
export default Contact;
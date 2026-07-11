import React from "react";
import { useParams } from "react-router-dom";
const UserDetailPage = ()=>{
    const {uid} = useParams();
    // console.log(uid)
    return(
        <>
        <h1>User Data page</h1>
        <h3>{uid}</h3>
        </>
    )
}
export default UserDetailPage;
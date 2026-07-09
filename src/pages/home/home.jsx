import React from "react";
import getCookie from 'js-cookie';

const Home = ()=>{
    const val = getCookie.get('myToken')
    console.log(val)
    return(
        <div>
            <h1>I am Home</h1>
        </div>
    )
}
export default Home;
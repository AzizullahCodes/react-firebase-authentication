import React, { useEffect, useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './utils/routes/routes';
import Navbar from './components/navbar/navbar';
import getCookie from 'js-cookie';


const App = () => {
     
      const [cookieVal,setCookieVal] = useState('');
      useEffect(()=>{
        let interval = setInterval(() => {
          setCookieVal(getCookie.get('myToken'))
          
        }, 1000);
    return ()=> clearInterval(interval)
      },[])
  
  return (
    <BrowserRouter>
  { cookieVal &&  <Navbar/>}
    <AppRoutes/>
    </BrowserRouter>
  )
}

export default App
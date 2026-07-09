import React, { useEffect, useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './utils/routes/routes';
import Navbar from './components/navbar/navbar';
import getCookie from 'js-cookie';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from './utils/firebaseConfiguration/firebase';



const App = () => {
  //checking current user
//   useEffect(() => {
//   const fetchCurrentUser = () => {
//     onAuthStateChanged(auth, async (user) => {
//       if (user) {
//         const authToken = await user.getIdToken();
//         const fetchSavedToken = getCookie.get('myToken');

//         if (authToken != fetchSavedToken) {
//           await signOut(auth);
//           getCookie.remove('myToken');
//           window.location.reload();
//         }
//         else console.log('Token is valid!');
//       }
//       else {
//         console.log('No user is available!');
//         // sirf tab signOut/reload karo jab cookie already maujood thi
//         const existingCookie = getCookie.get('myToken');
//         if (existingCookie) {
//           await signOut(auth);
//           getCookie.remove('myToken');
//           window.location.reload();
//         }
//       }
//     });
//   };

//   fetchCurrentUser();

//   const intervalId = setInterval(() => {
//     fetchCurrentUser();
//   }, 5000);

//   return () => clearInterval(intervalId);
// }, []);
  //checking current user end

  const [cookieVal, setCookieVal] = useState('');
  useEffect(() => {
    let interval = setInterval(() => {
      setCookieVal(getCookie.get('myToken'))

    }, 1000);
    return () => clearInterval(interval)
  }, [])

  return (
    <BrowserRouter>
      {cookieVal && <Navbar />}
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
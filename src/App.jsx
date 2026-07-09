import React, { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './utils/routes/routes';
import Cookies from 'js-cookie';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './utils/firebaseConfiguration/firebase';

const App = () => {
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const authToken = await user.getIdToken();
        // Just keep cookie in sync — don't sign out on mismatch
        Cookies.set('myToken', authToken, { expires: 1 });
      } else {
        console.log('No user is available!');
        Cookies.remove('myToken');
        // reload hata do — ProtectedRoute already redirect handle karega
      }
    });

    return () => unsubscribe(); // cleanup on unmount
  }, []);

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
};

export default App;
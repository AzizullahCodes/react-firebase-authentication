import React, { useEffect, useState } from 'react';
import { deleteUser } from 'firebase/auth';
import { auth } from "../../utils/firebaseConfiguration/firebase";
import Cookies from 'js-cookie';
import { useNavigate } from 'react-router-dom';
// import Swal from 'sweetalert2'; 
import Swal from 'sweetalert2';

const Profile = () => {
  const navigation = useNavigate();
  const user = auth.currentUser;
  const [loading, setLoading] = useState(false);

  const deleteMyAccountHandler = async () => {
    const confirm = await Swal.fire({
      title: 'Are you sure?',
      text: 'This will permanently delete your account. This cannot be undone!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete',
      confirmButtonColor: '#d33',
    });

    if (!confirm.isConfirmed) return;

    setLoading(true);
    try {
      await deleteUser(auth.currentUser);
      Cookies.remove('myToken');
      Swal.fire('Deleted!', 'Your account has been removed.', 'success');
      navigation('/login');
    } catch (error) {
      console.log(error);
      if (error.code === 'auth/requires-recent-login') {
        Swal.fire('Session expired', 'Please login again to delete your account.', 'warning');
        await auth.signOut();
        Cookies.remove('myToken');
        navigation('/login');
      } else {
        Swal.fire('Error', 'Something went wrong.', 'error');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    console.log(user);
  }, []);

  return (
    <div>
      <h2>My Profile</h2>
      <p>{user?.email}</p>
      <button onClick={deleteMyAccountHandler} disabled={loading}>
        {loading ? 'Deleting...' : 'Delete Account'}
      </button>
    </div>
  );
};

export default Profile;
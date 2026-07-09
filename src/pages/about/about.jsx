import React, { useEffect, useState } from "react";
import { db } from "../../utils/firebaseConfiguration/firebase";
import { collection, getDocs, deleteDoc, doc, updateDoc } from "firebase/firestore";

const About = () => {
    const [users, setUsers] = useState([]);

    const fetchUsersFromFirestore = async () => {
        try {
            const getData = await getDocs(collection(db, 'usersCollection'));
            const requiredData = getData.docs.map((item) => ({
                ...item.data(),
                id: item.id
            }));
            setUsers(requiredData);
        } catch (error) {
            console.log(error);
        }
    };

    const updateUser = async (user) => {
        // popup mein purana naam dikhega, naya type kar sakte ho
        const newName = prompt("Enter new name:", user.name);
        const newEmail = prompt("Enter new email:", user.email);

        // agar user ne Cancel dabaya toh kuch mat karo
        if (!newName || !newEmail) return;

        try {
            const docRef = doc(db, 'usersCollection', user.id);
            await updateDoc(docRef, {
                name: newName,
                email: newEmail,
            });
        } catch (error) {
            console.log(error);
        } finally {
            fetchUsersFromFirestore();
        }
    };

    const deleteUser = async (data) => {
        try {
            await deleteDoc(doc(db, 'usersCollection', data.id));
        } catch (error) {
            console.log('deleting error.... ', error);
        } finally {
            fetchUsersFromFirestore();
        }
    };

    useEffect(() => {
        fetchUsersFromFirestore();
    }, []);

    return (
        <div>
            <h1>I am about</h1>
            <ul>
                {users?.map((item) => (
                    <li key={item.id}>
                        Name : {item.name} | Email : {item.email}
                        <button onClick={() => deleteUser(item)}>delete</button>
                        <button onClick={() => updateUser(item)}>update user</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default About;
// import React, { useEffect, useState } from "react";
// import {db } from "../../utils/firebaseConfiguration/firebase";
// import { collection, getDocs,deleteDoc,doc} from "firebase/firestore";

// const About = ()=>{
//     const [users,setUsers] = useState([])
//     //deleteUser function 
//     // const deleteUser = async (data)=>{
//         // console.log(data)
//        try{
//         await deleteDoc(doc(db,'usersCollection',data.id))
//        }
//        catch(error){
//         console.log(error)
//        }
//        finally{
//         fetchUsersFromFirestore()
//        }

//     }
//     //fetchUsersFromFirestore function
//     const fetchUsersFromFirestore = async ()=>{
//         try{
//             const getData = await getDocs(collection(db,'usersCollection'))
//             console.log(getData)
//             const requiredData = getData.docs.map((item)=>{
//                 return(
//                     {
//                         id: item.id,
//                         ...item.data()
//                     }
                    
//                 )
//             })
//           console.log(requiredData)
//           requiredData && setUsers(requiredData)
//         }
//         catch(error){
//             console.log(error)
//         }
//     }
//     useEffect(()=>{
//         fetchUsersFromFirestore()
//     },[])
//     console.log('target ',users)
//     return(
//         <div>
//             <h1>I am about</h1>
//             <div>
//                 {
//                     users?.map((item)=>{
//                         return(<li key={item.id}>
//                             Name : {item.name}
//                             Email : {item.email}
//                             <button onClick={()=>deleteUser(item)}>delete</button>
//                         </li>)
//                     })
//                 }
//             </div>
//         </div>
//     )
// }
// export default About


import React, { useEffect, useState } from "react";
import { db } from "../../utils/firebaseConfiguration/firebase";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";

const About = () => {
    const [users, setUsers] = useState([]);

    const deleteUser = async (data) => {
        console.log(data.id)
        try {
            await deleteDoc(doc(db, 'usersCollection', data.id));
            console.log('deleted successfully')
        }
        catch (error) {
            console.log('deleting error.... ',error);
        }
        finally {
            fetchUsersFromFirestore();
        }
    };

    const fetchUsersFromFirestore = async () => {
        try {
            const getData = await getDocs(collection(db, 'usersCollection'));
            const requiredData = getData.docs.map((item) => ({
                ...item.data(),
                id: item.id
            }));
            setUsers(requiredData);
        }
        catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchUsersFromFirestore();
    }, []);

    return (
        <div>
            <h1>I am about</h1>
            <div>
                {users?.map((item) => (
                    <li key={item.id}>
                        Name : {item.name}
                        Email : {item.email}
                        <button onClick={() => deleteUser(item)}>delete</button>
                    </li>
                ))}
            </div>
        </div>
    );
};

export default About;
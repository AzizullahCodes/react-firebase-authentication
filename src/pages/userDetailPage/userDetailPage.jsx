// import React from "react";
// import { useParams } from "react-router-dom";
// const UserDetailPage = ()=>{
//     const {uid} = useParams();
//     // console.log(uid)
//     return(
//         <>
//         <h1>User Data page</h1>
//         <h3>{uid}</h3>
//         </>
//     )
// }
// export default UserDetailPage;


import React from 'react';
import './userDetailPage.css'
import { useParams } from 'react-router-dom';
import {
  MDBCard,
  MDBCardHeader,
  MDBCardBody,
  MDBCardTitle,
  MDBCardText,
  MDBBtn,
  MDBContainer,
  MDBRow,
  MDBCol
} from 'mdb-react-ui-kit';

export default function UserDetailPage() {
  return (
    
        <MDBContainer>
            <MDBRow>
                <MDBCol md={4}>
                    <MDBCard>
      <MDBCardHeader>Featured</MDBCardHeader>
      <MDBCardBody>
        <MDBCardTitle>Special title treatment</MDBCardTitle>
        <MDBCardText>With supporting text below as a natural lead-in to additional content.</MDBCardText>
        <MDBBtn href='#'>Go somewhere</MDBBtn>
      </MDBCardBody>
    </MDBCard>
                </MDBCol>

                 <MDBCol md={4}>
                    <MDBCard>
      <MDBCardHeader>Featured</MDBCardHeader>
      <MDBCardBody>
        <MDBCardTitle>Special title treatment</MDBCardTitle>
        <MDBCardText>With supporting text below as a natural lead-in to additional content.</MDBCardText>
        <MDBBtn href='#'>Go somewhere</MDBBtn>
      </MDBCardBody>
    </MDBCard>
                </MDBCol>

                 <MDBCol md={4}>
                    <MDBCard>
      <MDBCardHeader>Featured</MDBCardHeader>
      <MDBCardBody>
        <MDBCardTitle>Special title treatment</MDBCardTitle>
        <MDBCardText>With supporting text below as a natural lead-in to additional content.</MDBCardText>
        <MDBBtn href='#'>Go somewhere</MDBBtn>
      </MDBCardBody>
    </MDBCard>
                </MDBCol>
            </MDBRow>
        </MDBContainer>

   
  );
}
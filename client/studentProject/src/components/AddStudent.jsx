import React, { useState } from 'react'
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import {toast} from 'react-toastify'
import { addStudent } from '../api/fetchapi';
import { useNavigate } from 'react-router-dom';


function AddStudent() {

  const [student,setStudent]=useState({
    name:"",place:"",email:"",phone:""

  })
  const navigate=useNavigate()
  console.log(student);

  const formSubmit=()=>{
    const {name,place,email,phone}=student
    if(!name || !place || !email || !phone){
      toast("Invalid input ")
      
    }
    else{
      addStudent(student).then((res)=>{
        console.log(res.data);
        toast("Student data added successfully..")
         navigate('/')
        
      })
    }
  }
  
  return (
    <div>
      <div className='d-flex w-100 justify-content-center align-items-center'>
        <div className='w-50 p-4 border shadow g-5'>
    <FloatingLabel controlId="name" label="Name">
         <Form.Control type="text" placeholder="..." onChange={(e)=>{setStudent({...student,name:e.target.value})}} />
      </FloatingLabel>
      <FloatingLabel controlId="place" label="Place">
         <Form.Control type="text" placeholder="..." onChange={(e)=>{setStudent({...student,place:e.target.value})}}/>
      </FloatingLabel>
      <FloatingLabel controlId="email" label="Email">
         <Form.Control type="email" placeholder="..." onChange={(e)=>{setStudent({...student,email:e.target.value})}} />
      </FloatingLabel>
      <FloatingLabel controlId="phone" label="Phone">
         <Form.Control type="text" placeholder="..." onChange={(e)=>{setStudent({...student,phone:e.target.value})}}/>
      </FloatingLabel>
      <div className='d-flex justify-content-center p-3 align-items-center'>
        <button className='btn btn-success' type='button' onClick={formSubmit}>Add Student</button>
      </div>
  
      </div>
      </div>
    </div>
  )
}

export default AddStudent
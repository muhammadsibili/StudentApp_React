import React, { useState } from 'react'
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { getStudent,updateStudent } from '../api/fetchapi';
import { useEffect } from 'react';
import { useParams,useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';


function EditStudent() {

  const [student ,setStudent]=useState({
    name:"",place:"",email:"",phone:""
  })
  
  const {id}=useParams()
  console.log(id);

  const navigate=useNavigate()
  
  useEffect(()=>{
    getStudent(id).then((res)=>{
      console.log(res.data);
      setStudent(res.data)
      
    })
      
    },[])

    const formSubmit=()=>{
      updateStudent(id,student).then((res)=>{

        console.log(res.data);
        toast("Student data updated")
        navigate('/')
        
      })

    }

  return (
    <div>
      <div className='d-flex w-100 justify-content-center align-items-center'>
        <div className='w-50 p-4 border shadow g-5'>
    <FloatingLabel controlId="name" label="Name">
         <Form.Control type="text" placeholder="..." value={student.name} onChange={(e)=>{setStudent({...student,name:e.target.value})}} />
      </FloatingLabel>
      <FloatingLabel controlId="place" label="Place">
         <Form.Control type="text" placeholder="..." value={student.place}onChange={(e)=>{setStudent({...student,place:e.target.value})}} />
      </FloatingLabel>
      <FloatingLabel controlId="email" label="Email">
         <Form.Control type="email" placeholder="..." value={student.email} onChange={(e)=>{setStudent({...student,email:e.target.value})}}/>
      </FloatingLabel>
      <FloatingLabel controlId="phone" label="Phone">
         <Form.Control type="text" placeholder="..." value={student.phone} onChange={(e)=>{setStudent({...student,phone:e.target.value})}}/>
      </FloatingLabel>
      <div className='d-flex justify-content-center p-3 align-items-center'>
        <button className='btn btn-success' onClick={formSubmit}>Edit Data</button>
      </div>
  
      </div>
      </div>
    </div>
  )
}

export default EditStudent
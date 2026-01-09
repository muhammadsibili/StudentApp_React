import React, { use, useState } from 'react'
import {Link} from 'react-router-dom'
import { listStudents,deleteStudent } from '../api/fetchapi'
import { useEffect } from 'react'
import { toast } from 'react-toastify'

function Home() {

    const [students,setStudents]=useState([])

    useEffect(()=>{ 
        listStudents().then((res)=>{
            console.log(res.data);
            setStudents(res.data)
            
        })
    },[])

    const deleteData=(id)=>{
        deleteStudent(id).then((res)=>{
            console.log(res.data);
            toast("Student Data Deleted")
            
        })
    }
  return (
    <>
      
      <div className='d-flex flex-column justify-content-center align-items-center w-100'>
        <div className='w-75 p-5 border shadow'>
            <h4 className='text-center'>Student List</h4>
            <table className='table table-bordered table-secondary table-striped'>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Place</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Edit</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                  {

                    students.length >0?
                     students.map((stud)=>(
                          <tr>
                        <td>{stud.id}</td>
                        <td>{stud.name}</td>
                        <td>{stud.place}</td>
                        <td>{stud.email}</td>
                        <td>{stud.phone}</td>
                        <td>
                        <Link to={`edit/${stud.id}`}>
                          <i class="fa-solid fa-pen-to-square" style={{color: "#74C0FC;"}}></i>
                        </Link>
                        </td>
                        <td>
                        <i onClick={()=>{deleteData(stud.id)}} className="fa-solid fa-trash" style={{color: "#ff0000;"}}></i>
                        </td>
                    </tr>
                     ))

                    :<h4>No Students</h4>
                  }
                </tbody>
            </table>
        </div>
      </div>



    </>

    )
}

export default Home
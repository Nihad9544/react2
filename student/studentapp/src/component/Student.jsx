import { Button, TextField } from '@mui/material'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const Student = () => {
  var Navigate=useNavigate()
var location=useLocation()
console.log(location.state)
  var[stu,setstu]=useState({Name:"",Age:"",Department:"",Mark:""})
const Handleadd=()=>{
  if(location.state!== null){
      axios.put("http://localhost:3005/update/"+location.state.val._id,stu)
  .then((res)=>{
    alert(res.data)
    Navigate("/stu")
  })}
 else{
  axios.post("http://localhost:3005/Add",stu)
  .then((res)=>{
    alert(res.data)
    Navigate("/stu")
  })}}
  
  const Hi=(e)=>{
    setstu({...stu,[e.target.name]:e.target.value})
    console.log(stu)
  }
  if(location.state !== null){
    useEffect(()=>{
      setstu({...Stu,
        Name:location.state.val.Age,
      Age:location.state.val.Age,
    Department:location.state.val.Department,
  Mark:location.state.val.Mark,
    })
  },[])
  }

  
  return (
    <div>
        <br /><br /><br />
        <h1>Add student</h1>
         <TextField label="name" varient='standard' name='Name' value={stu.Name} onChange={Hi}/><br /><br />
           <TextField label="age" varient='standard' name='Age' value={stu.Age} onChange={Hi}/><br /><br />
             <TextField label="department" varient='standard' name='Department' value={stu.Department} onChange={Hi}/><br /><br />
            <TextField label="mark" varient='standard' name='Mark' value={stu.Mark} onChange={Hi}/><br /><br />
               <Button variant="contained" onClick={Handleadd}>Add</Button>
    
    </div>
  )
}

export default Student
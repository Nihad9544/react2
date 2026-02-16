import { Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import axios from 'axios'
import React, { useEffect, useState } from 'react'


const TableData = () => {
  const [data1, setdata1] = useState([])
   useEffect(() => {
  axios.get("http://localhost:3005/view")
    .then((res)=>{
      console.log(res.data)
          setdata1(res.data)
    })  
       })
       const Hde1 = (id) => {
        console.log(id)
        axios.delete("http://localhost:3005/remove/"+id)
        .then((res)=>{
          alert(res.data)
      }) }
  const Hde2 =()
  
  return (
    <div>
        <br /><br /><br />
        <TableContainer component={Paper}>
        <Table>
            <TableHead>
            <TableRow>
               <TableCell>Name</TableCell>
                 <TableCell>Age</TableCell>
                  <TableCell>Department</TableCell>
                   <TableCell>Mark</TableCell>
                   <TableCell>Delete</TableCell>
                   <TableCell>Update</TableCell>
            </TableRow>
              </TableHead>
              <TableBody>
             {data1.map((val) => {
              return(

            <TableRow>
               <TableCell>{val.Name}</TableCell>
                 <TableCell>{val.Age}</TableCell>
                  <TableCell>{val.Department}</TableCell>
                   <TableCell>{val.Mark}</TableCell>
                     <TableCell><Button varient='constained' onClick={()=>{Hde1(val._id)}} >delete</Button></TableCell>
                     <TableCell><Button varient='constained' onClick={()=>{Hde2(val)}} >update</Button></TableCell>
                     
                     
            </TableRow>
             )})}
             </TableBody>

          
            
        </Table>
        </TableContainer>
    </div>
  )
}

export default TableData
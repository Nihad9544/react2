import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './component/Navbar'
import { Route, Routes } from 'react-router-dom'
import Student from './component/Student'
import TableData from './component/TableData'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      <Routes>
        <Route path='/stu' element={<Student/>}/>
         <Route path='/table' element={<TableData/>}/>
      </Routes>
    </>
  )
}

export default App

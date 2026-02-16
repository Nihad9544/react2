import { AppBar, Button, Toolbar, Typography } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
        <AppBar>
            <Toolbar>
                    <h3>student</h3>&nbsp;&nbsp;
                 <Link to="/stu">
                <Button variant='contained' color='secondary'>Add</Button>&nbsp;&nbsp;
                </Link>
                <Link to="/table">
                <Button variant='contained' color='secondary'>View</Button>
    
                </Link>
            </Toolbar>
        </AppBar>
    </div>
  )
}

export default Navbar
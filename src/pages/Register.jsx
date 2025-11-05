import { Box, Paper, Typography } from '@mui/material'
import React, { useState } from 'react'
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useNavigate } from 'react-router-dom';

function Register() {

    const navigate = useNavigate()

    const [user , setUser] = useState({

      Username :"",
      Email :"",
      Password :""
    })

    const handleRegister = (e) => {
    e.preventDefault();
    const existingUsers = JSON.parse(localStorage.getItem("users")) || [];

    const userExists = existingUsers.find(
      (u) => u.Email === user.Email
    );

    if (userExists) {
      alert("User with this email already exists!");
      return;
    }

    
    existingUsers.push(user);
    localStorage.setItem("users", JSON.stringify(existingUsers));

    alert("Registration Successful!");
    navigate("login");
  };


     

    return (

      
        <>
            <Box
                sx={{

                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    height: "100vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <Paper
                    elevation={6}
                    sx={{
                        p: 4,
                        width: 400,
                        backdropFilter: "blur(10px)",
                        backgroundColor: "rgba(255, 255, 255, 0.11)",
                        borderRadius: "16px",
                        color: "white",
                        boxShadow: "0 8px 32px rgba(31,38,135,0.37)",
                    }}
                >
                    <Typography sx={{ backgroundColor: '#518ce5ff',alignItems:'center' }}>
                        Register here

                    </Typography>
                    <TextField fullWidth
                        label="Username"
                        variant="outlined"
                        margin="normal"
                        value={user.Username} 
                          onChange={(e) => setUser({ ...user, username: e.target.value })}
/>

                        <TextField fullWidth
                        label="Email"
                        variant="outlined"
                        margin="normal"
                        value={user.Email}
                              onChange={(e) => setUser({ ...user, Email: e.target.value })} />

                        <TextField fullWidth
                        label="Password"
                        variant="outlined"
                        margin="normal"
                        value={user.Password}
                              onChange={(e) => setUser({ ...user, Password: e.target.value })}
                         />

                              <Button onClick={handleRegister} variant="contained" className='text-center align-item-center justify-content-center'>Register</Button>


                        

                        
                    



                </Paper>


            </Box>

        </>
    )
}

export default Register
import { Box, Button, Paper, TextField, Typography } from '@mui/material'
import React from 'react'

function Login() {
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
                    <Typography sx={{ backgroundColor: '#518ce5ff' }}>
                        Login

                    </Typography>
                    

                        <TextField fullWidth
                        label="Email"
                        variant="outlined"
                        margin="normal" />

                        <TextField fullWidth
                        label="Password"
                        variant="outlined"
                        margin="normal" />

                              <Button variant="contained" className='text-center align-item-center justify-content-center'>Login</Button>


                        

                        
                    



                </Paper>


            </Box>

    </>
  )
}

export default Login
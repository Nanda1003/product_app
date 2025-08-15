import React from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';

const Login = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',   // horizontal center
        alignItems: 'center',       // vertical center
        height: '100vh',             // full viewport height
        backgroundColor: '#f5f5f5'  // optional background
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',  // stack elements vertically
          gap: 2,                    // space between elements
          padding: 3,
          backgroundColor: 'white',
          borderRadius: 2,
          boxShadow: 3
        }}
      >
        <h2 style={{alignSelf:"center"}}>User Login</h2>
        <TextField label="Username" variant="outlined" />
        <TextField label="Password" variant="outlined" type="password" />
        <Button variant="contained" sx={{ backgroundColor: 'black' }}>
          Login
        </Button>
      </Box>
    </Box>
  );
};

export default Login;
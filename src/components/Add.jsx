import React from 'react';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';

const Add = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column', 
        gap: 2,                   
        maxWidth: 400,            
        margin: 'auto',           
        marginTop: 5,             
        padding: 3,
        backgroundColor: 'white',
        borderRadius: 2,
        boxShadow: 3
      }}
    >
      <h2 style={{alignSelf:"center"}}>User Login</h2>
      <TextField id="outlined-basic" label="Product Name" variant="outlined" />
      <TextField
        id="outlined-multiline-static"
        label="Product Description"
        multiline
        minRows={4}
        variant="outlined"
      />
      <TextField id="outlined-basic" label="Status" variant="outlined" />
      <TextField id="outlined-basic" label="Product Image" variant="outlined" />
    </Box>
  );
};

export default Add;
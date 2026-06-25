import React, { useState } from 'react';
import { Box, Typography, Button } from '@mui/material';
import img1 from "../../assets/Home/Rectangle 868.png"

export default function Apartment6() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Email юборилди:', email);
  };

  return (
    <Box
    c
      sx={{
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        py: { xs: 8, md: 12 }, 
        px: 2,
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      className="bg1"
    >
      <Typography
        variant="subtitle1"
        sx={{
          color: '#222222',
          fontWeight: 600,
          letterSpacing: '0.5px',
          mb: 1,
          fontSize: { xs: '0.9rem', md: '1.1rem' },
        }}
      >
        Do you have any questions?
      </Typography>

      <Typography
        variant="h2"
        component="h2"
        sx={{
          color: '#222222',
          fontWeight: 700,
          mb: 4,
          fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4.5rem' },
        }}
      >
        Contact us
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          display: 'flex',
          width: '100%',
          maxWidth: '600px',
          height: '55px',
          boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
        }}
      >
        <Box
          component="input"
          type="email"
          placeholder="Enter your mail"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          sx={{
            flexGrow: 1,
            border: 'none',
            outline: 'none',
            px: 3,
            fontSize: '1rem',
            fontFamily: 'inherit',
            backgroundColor: '#ffffff',
            borderTopLeftRadius: '2px',
            borderBottomLeftRadius: '2px',
            '&::placeholder': {
              color: '#999999',
            },
          }}
        />

        <Button
          type="submit"
          variant="contained"
          disableElevation
          sx={{
            backgroundColor: '#222222',
            color: '#ffffff',
            px: { xs: 3, sm: 5 },
            fontSize: '1rem',
            fontWeight: 600,
            textTransform: 'none',
            borderRadius: '0px',
            borderTopRightRadius: '2px',
            borderBottomRightRadius: '2px',
            '&:hover': {
              backgroundColor: '#111111',
            },
          }}
        >
          Send
        </Button>
      </Box>
    </Box>
  );
}
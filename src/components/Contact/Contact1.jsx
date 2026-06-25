import React, { useState } from 'react';
import { Box, Typography, TextField, Button } from '@mui/material';

const Contact1 = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitted data:', formData);
  };

  return (
    <Box
      sx={{
        color: '#ffffff',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        px: { xs: 2, sm: 4, md: 8 }, 
        py: 6,
        width: '100%',
        boxSizing: 'border-box'
      }}
    >
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          maxWidth: '1100px',
          width: '100%',
          mx: 'auto'
        }}
      >
        <Typography
          variant="h3"
          sx={{
            fontWeight: 'bold',
            fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
            mb: 4,
            lineHeight: 1.2
          }}
        >
          <Box component="span" sx={{ color: '#fcd34d' }}>Be in touch</Box>
          <br />
          with us
        </Typography>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' }, 
            gap: 2,
            mb: 2
          }}
        >
          <TextField
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            variant="outlined"
            fullWidth
            sx={inputStyles}
          />
          <TextField
            name="email"
            placeholder="Email *"
            required
            value={formData.email}
            onChange={handleChange}
            variant="outlined"
            fullWidth
            sx={inputStyles}
          />
          <TextField
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
            variant="outlined"
            fullWidth
            sx={inputStyles}
          />
        </Box>

        <Box sx={{ mb: 4 }}>
          <TextField
            name="message"
            placeholder="Message *"
            required
            multiline
            rows={6}
            value={formData.message}
            onChange={handleChange}
            variant="outlined"
            fullWidth
            sx={inputStyles}
          />
        </Box>

        <Button
          type="submit"
          variant="contained"
          sx={{
            backgroundColor: '#fcd34d', 
            color: '#000000',
            fontWeight: 'bold',
            px: 4,
            py: 1.5,
            borderRadius: 0, 
            fontSize: '0.9rem',
            letterSpacing: '1px',
            '&:hover': {
              backgroundColor: '#fbbf24'
            }
          }}
        >
          SUBMIT
        </Button>
      </Box>
    </Box>
  );
};

const inputStyles = {
  '& .MuiOutlinedInput-root': {
    color: '#ffffff',
    borderRadius: 0, 
    '& fieldset': {
      borderColor: 'rgba(255, 255, 255, 0.3)' 
    },
    '&:hover fieldset': {
      borderColor: 'rgba(255, 255, 255, 0.5)'
    },
    '&.Mui-focused fieldset': {
      borderColor: '#fcd34d'
    }
  },
  '& .MuiInputBase-input::placeholder': {
    color: '#888888', 
    opacity: 1
  }
};

export default Contact1;
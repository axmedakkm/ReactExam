import React from 'react';
import { Box, Typography } from '@mui/material';
import backgroundImage from "../../assets/Home/1920x1080.png"; // Акси заминаро ин ҷо гузоред

export default function Apartment1() {
  return (
    <Box
      sx={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center', 
      }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: '1400px', 
          px: { xs: 2, sm: 4 }, 
          boxSizing: 'border-box',
          py: 4,
        }}
      >
        
        <Box
          sx={{
            width: '100%',
            height: { xs: '500px', sm: '600px', md: '650px' },
            position: 'relative',
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${backgroundImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end', 
            p: { xs: 4, sm: 6, md: 8 },
            overflow: 'hidden',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: { xs: 16, sm: 48, md: 64 },
              display: 'flex',
              flexDirection: 'column',
              zIndex: 2,
            }}
          >
            
          </Box>

          <Box
            sx={{
              position: 'relative',
              zIndex: 2,
              maxWidth: '800px', 
              mb: { xs: 2, sm: 4 },
            }}
          >
            <Typography
              variant="body1"
              sx={{
                color: '#ffffff',
                fontSize: { xs: '1rem', sm: '1.2rem' },
                fontWeight: 400,
                mb: 1,
              }}
            >
              Rent
            </Typography>

            <Typography
              variant="h1"
              component="h1"
              sx={{
                fontWeight: 700,
                fontSize: { xs: '2.2rem', sm: '3.2rem', md: '4rem' },
                lineHeight: 1.2,
                color: '#ffffff',
              }}
            >
              Furnished Apartments{' '}
              <Box component="span" sx={{ color: '#f1c40f' }}>
                in Dubai
              </Box>
            </Typography>
          </Box>

        </Box>


      </Box>
    </Box>
  );
}
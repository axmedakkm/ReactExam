import React from 'react';
import { Box, Typography } from '@mui/material';

const ContactMap = () => {
  return (
    <Box
      sx={{
        maxWidth:"1350px",
        margin:"auto",
        position: 'relative',
        width: '100%',
        minHeight: { xs: 'auto', md: '550px' }, 
        display: 'flex',
        flexDirection: { xs: 'column-reverse', md: 'row' },
        backgroundColor: '#1e1e1e',
        overflow: 'hidden'
      }}
    >
      <Box
        sx={{
          width: '100%',
          height: { xs: '300px', md: '550px' }, 
          position: { xs: 'relative', md: 'absolute' },
          top: 0,
          left: 0,
          zIndex: 1
        }}
      >
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115512.28531102985!2d55.19565518469074!3d25.195071190547144!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43496ad9c645%3A0xbde66e5084295162!2sDubai%20-%20United%20Arab%20Emirates!5e0!3m2!1sen!2s!4v1719360000000!5m2!1sen!2s"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Dubai Map"
        />
      </Box>

      <Box
        sx={{
          position: { xs: 'relative', md: 'absolute' },
          top: { md: '10%' },
          left: { md: '10%' },
          zIndex: 2,
          backgroundColor: '#222222',
          color: '#ffffff',
          width: { xs: '100%', md: '450px' },
          p: { xs: 4, md: 6 },
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          gap: 3
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontWeight: 'bold',
            fontSize: '1.8rem',
            letterSpacing: '0.5px'
          }}
        >
          Dubai, <Box component="span" sx={{ color: '#fcd34d' }}>UAE</Box>
        </Typography>

        <Typography
          variant="body2"
          sx={{
            color: '#aaaaaa',
            lineHeight: 1.6,
            fontSize: '0.9rem',
            maxWidth: '300px'
          }}
        >
          269 King Str, 05th Floor, Ultral Hosue Building, Dubai, VIC 3000, UAE.
        </Typography>

        <Typography
          variant="h5"
          sx={{
            fontWeight: 'bold',
            fontSize: { xs: '1.4rem', md: '1.6rem' },
            my: 1,
            whiteSpace: 'nowrap'
          }}
        >
          +99 (0) 344 956 4050
        </Typography>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, fontSize: '0.85rem' }}>
          <Typography variant="body2" sx={{ color: '#aaaaaa' }}>
            <Box component="span" sx={{ fontWeight: 'bold', color: '#ffffff' }}>Email:</Box> info@sparch.co
          </Typography>

          <Typography variant="body2" sx={{ color: '#aaaaaa', fontWeight: 'bold', mt: 1 }}>
            <Box component="span" sx={{ color: '#ffffff' }}>Follow us:</Box>
          </Typography>

          <Typography variant="body2" sx={{ color: '#aaaaaa' }}>
            <Box component="span" sx={{ fontWeight: 'bold', color: '#ffffff' }}>Work Hours:</Box> Monday - Friday : 08h00 - 17h30
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default ContactMap;
import React from 'react';
import { Box, Typography } from '@mui/material';

export default function Apartment3() {
  return (
    <Box
      sx={{
        width: '100%',
        color: '#ffffff',
        display: 'flex',
        justifyContent: 'center',
        py: { xs: 6, md: 10 },
        px: { xs: 2, sm: 4 },
      }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: '1400px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Box sx={{ maxWidth: '850px', width: '100%' }}>
          
          <Typography
            variant="h4"
            component="h3"
            sx={{
              fontWeight: 700,
              fontSize: { xs: '1.8rem', md: '2.2rem' },
              mb: 4,
            }}
          >
            Methods for Everyone
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: '#aaaaaa',
              lineHeight: 1.8,
              fontSize: { xs: '0.95rem', md: '1.05rem' },
              mb: 4,
              textAlign: 'justify',
            }}
          >
            Everything along the way, to and from, fascinated her: every pebble, ant, 
            stick, leaf, blade of grass, and crack in the sidewalk was something to be 
            picked up, looked at, tasted, smelled, and shaken. Everything was interesting 
            to her. She knew nothing. I knew everything...been there, done that. She was 
            in the moment, I was in the past. She was mindful. I was mindless.
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: '#aaaaaa',
              lineHeight: 1.8,
              fontSize: { xs: '0.95rem', md: '1.05rem' },
              mb: 6,
              textAlign: 'justify',
            }}
          >
            One touch of a red-hot stove is usually all we need to avoid that kind of 
            discomfort in the future. The same is true as we experience the emotional 
            sensation of stress from our first instances of social rejection or ridicule. 
            We quickly learn to fear and thus automatically avoid potentially stressful 
            situations of all kinds, including the most common of all: making mistakes.
          </Typography>

          <Box
            sx={{
              position: 'relative',
              border: '2px solid #bfa15f', 
              p: { xs: 4, md: 5 },
              pl: { xs: 4, md: 7 }, 
              backgroundColor: '#1a1a1a',
              display: 'flex',
              flexDirection: 'column',
              gap: 3,
            }}
          >
            <Typography
              sx={{
                position: 'absolute',
                top: { xs: 15, md: 25 },
                left: { xs: 15, md: 25 },
                fontSize: '4rem',
                color: '#bfa15f',
                fontFamily: 'Georgia, serif',
                lineHeight: 1,
                userSelect: 'none',
              }}
            >
              ”
            </Typography>

            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                fontSize: { xs: '1.05rem', md: '1.2rem' },
                lineHeight: 1.6,
                color: '#ffffff',
                pl: { xs: 4, md: 2 }, 
              }}
            >
              Our greatest weakness lies in giving up. The most certain way to 
              succeed is always to try just one more time. emotional sensation 
              of stress from our firs
            </Typography>

            <Box sx={{ pl: { xs: 4, md: 2 } }}>
              <Typography
                variant="body1"
                sx={{ fontWeight: 700, color: '#ffffff', fontSize: '1rem' }}
              >
                Paul
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: '#888888', fontSize: '0.85rem', mt: 0.5 }}
              >
                Elite Author
              </Typography>
            </Box>

          </Box>

        </Box>
      </Box>
    </Box>
  );
}
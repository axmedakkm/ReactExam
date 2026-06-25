import React from 'react';
import { Box, Typography, Link, Breadcrumbs } from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import img1 from "../../assets/Apartment/1110x628.png"

export default function Apartment2() {
  return (
    <Box
      sx={{
        width: '100%',
        color: '#ffffff',
        py: { xs: 4, md: 8 },
      }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: '1400px',
          margin:"auto",
          mx: 'auto',
          px: { xs: 2, sm: 4, md: 8 },
          boxSizing: 'border-box',
          alignItems:"center"
        }}
      >
        
        <Breadcrumbs
          separator={<NavigateNextIcon sx={{ fontSize: '0.9rem', color: '#666666' }} />}
          aria-label="breadcrumb"
          sx={{
            mb: { xs: 6, md: 10 },
            '& .MuiBreadcrumbs-separator': { mx: 0.5 },
            display:"flex",
            alignItems:"center"
          }}
        >
          <Link
            underline="none"
            color="inherit"
            href="#"
            sx={{
              fontSize: '0.85rem',
              color: '#aaaaaa',
              '&:hover': { color: '#ffffff' },
            }}
          >
            Main
          </Link>
          <Link
            underline="none"
            color="inherit"
            href="#"
            sx={{
              fontSize: '0.85rem',
              color: '#aaaaaa',
              '&:hover': { color: '#ffffff' },
            }}
          >
            Services
          </Link>
          <Link
            underline="none"
            color="inherit"
            href="#"
            sx={{
              fontSize: '0.85rem',
              color: '#aaaaaa',
              '&:hover': { color: '#ffffff' },
            }}
          >
            Rent
          </Link>
          <Typography
            sx={{
              fontSize: '0.85rem',
              color: '#666666', // Ранги хира барои саҳифаи ҷорӣ
            }}
          >
            Furnished Apartments in Dubai
          </Typography>
        </Breadcrumbs>

        <Box
          sx={{
            display: 'flex',
            flexDirection:"column",
            alignItems:"center", 
            gap:"30px"
          }}
        >
          <Box
            sx={{
              width: { xs: '100%', md: '70%' },
              display: 'flex',
              flexDirection: 'column',
              gap: 4, 
            }}
          >
            <Typography
              variant="body1"
              sx={{
                color: '#aaaaaa',
                lineHeight: 1.8,
                fontSize: { xs: '0.9rem', md: '1rem' },
                textAlign: 'justify',
              }}
            >
              This response is important for our ability to learn from mistakes, but it also gives rise to
              self-criticism, because it is part of the threat-protection system. In other words, what keeps
              us safe can go too far, and keep us too safe. In fact it can trigger self-censoring.
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: '#aaaaaa',
                lineHeight: 1.8,
                fontSize: { xs: '0.9rem', md: '1rem' },
                textAlign: 'justify',
              }}
            >
              One touch of a red-hot stove is usually all we need to avoid that kind of discomfort in the
              future. The same is true as we experience the emotional sensation of stress from our first
              instances of social rejection or ridicule. We quickly learn to fear and thus automatically
              avoid potentially stressful situations of all kinds, including the most common of all:
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: '#aaaaaa',
                lineHeight: 1.8,
                fontSize: { xs: '0.9rem', md: '1rem' },
                textAlign: 'justify',
              }}
            >
              This response is important for our ability to learn from mistakes, but it also gives rise to
              self-criticism, because it is part of the threat-protection system. In other words, what keeps
              us safe can go too far, and keep us too safe. In fact it can trigger self-censoring.
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: '#aaaaaa',
                lineHeight: 1.8,
                fontSize: { xs: '0.9rem', md: '1rem' },
                textAlign: 'justify',
              }}
            >
              One touch of a red-hot stove is usually all we need to avoid that kind of discomfort in the
              future. The same is true as we experience the emotional sensation of stress from our first
              instances of social rejection or ridicule. We quickly learn to fear and thus automatically
              avoid potentially stressful situations of all kinds, including the most common of all:
            </Typography>
          </Box>
          <img src={img1} alt="" />
        </Box>

      </Box>
    </Box>
  );
}


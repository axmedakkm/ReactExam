import React from 'react';
import { Box, Container, Typography, Avatar } from '@mui/material';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

const testimonialsData = [
  {
    id: 1,
    name: 'Paul',
    role: 'Owner in Paul.com',
    text: 'Projects for many large domestic and foreign corporations, enterprises in many elds such as nance, banking, F&B, education, communication.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80', // Акси намунавӣ
  },
  {
    id: 2,
    name: 'Robert',
    role: 'Founder in Apple inc.',
    text: 'Founded in 2007, Sparch is specializing in providing innovative services such as website design, brand identity and marketing.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80', // Акси намунавӣ
  },
  {
    id: 3,
    name: 'Paul',
    role: 'Owner in Paul.com',
    text: 'Projects for many large domestic and foreign corporations, enterprises in many elds such as nance, banking, F&B, education, communication.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
  },
  {
    id: 4,
    name: 'Sarah',
    role: 'Manager in DesignCo',
    text: 'Great experience working together on architectural visualization and interior design concepts.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
  }
];

export default function Home8() {
  return (
    <Box
      sx={{
        color: '#ffffff',
        py: { xs: 8, md: 12 },
        px: 2,
        overflow: 'hidden',
        '& .swiper-pagination-bullet': {
          backgroundColor: '#888888',
          opacity: 1,
          width: 8,
          height: 8,
          transition: 'all 0.3s ease',
        },
        '& .swiper-pagination-bullet-active': {
          backgroundColor: '#bfa15f !important', 
          width: '10px',
          height: '10px',
        },
        '& .swiper': {
          overflow: 'visible !important', 
        }
      }}
    >
      <Container maxWidth="lg">
        
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          centeredSlides={true}
          loop={true}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
            dynamicBullets: false,
          }}
          breakpoints={{
            600: {
              slidesPerView: 1.5,
            },
            960: {
              slidesPerView: 2.3, 
            },
          }}
          className="testimonials-swiper"
        >
          {testimonialsData.map((slide) => (
            <SwiperSlide key={slide.id}>
              <Box
                sx={{
                  position: 'relative',
                  backgroundColor: '#242424',
                  border: '1px solid #3a3a3a',
                  borderRadius: '2px',
                  p: { xs: 4, md: 5 },
                  pt: 6,
                  mt: 6, 
                  mb: 6, 
                  minHeight: '220px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  transition: 'all 0.4s ease',
                  
                  '&:hover': {
                    borderColor: '#bfa15f',
                  },
                  '.swiper-slide-active &': {
                    borderColor: '#bfa15f',
                  }
                }}
              >
                <Avatar
                  src={slide.avatar}
                  alt={slide.name}
                  sx={{
                    width: 75,
                    height: 75,
                    position: 'absolute',
                    top: -37.5,
                    left: 40,
                    border: '3px solid #1e1e1e',
                  }}
                />

                <Typography
                  sx={{
                    position: 'absolute',
                    top: 20,
                    right: 30,
                    fontSize: '4.5rem',
                    color: '#bfa15f',
                    fontFamily: 'Georgia, serif',
                    lineHeight: 1,
                    opacity: 0.8,
                    userSelect: 'none'
                  }}
                >
                  ”
                </Typography>

                <Box sx={{ mb: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600, color: '#ffffff' }}>
                    {slide.name}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#bfa15f', fontSize: '0.85rem' }}>
                    {slide.role}
                  </Typography>
                </Box>

                <Typography variant="body2" sx={{ color: '#aaaaaa', lineHeight: 1.7, fontSize: '0.9rem' }}>
                  {slide.text}
                </Typography>

              </Box>
            </SwiperSlide>
          ))}
        </Swiper>

      </Container>
    </Box>
  );
}
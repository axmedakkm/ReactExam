import React, { useState } from 'react';
import { Box, Typography, Button } from '@mui/material';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

import imgLeft from '../../assets/Apartment/530x302.png';   
import imgCenter from '../../assets/Apartment/1110x628.png'; 
import img1 from  "../../assets/Apartment/540x302.png"

export default function ApartmentProposals() {
  const [hoveredCard, setHoveredCard] = useState(null);

  const cardsData = [
    {
      id: 1,
      title: "Mortgage Registration",
      img: imgLeft,
      desc: "A person applying for a mortgage in the United Arab Emirates must meet the following requirements."
    },
    {
      id: 2,
      title: "Property Management",
      img: imgCenter,
      desc: "Full cycle of property management, from searching for tenants to maintaining the technical condition."
    },
    {
      id: 3,
      title: "Legal Support",
      img: img1,
      desc: "Complete legal security of transactions, verification of documents, and support at all stages."
    }
  ];

  return (
    <Box
      sx={{
        width: '100%',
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
          gap: 4,
        }}
      >
        
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
          }}
        >
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              fontSize: { xs: '1.8rem', md: '2.5rem' },
              color: '#ffffff',
            }}
          >
            We will also propose
          </Typography>
          
          <Button
            endIcon={<ArrowForwardIosIcon sx={{ fontSize: '0.8rem !important' }} />}
            sx={{
              color: '#888888',
              textTransform: 'none',
              fontSize: '0.9rem',
              '&:hover': { color: '#ffffff', backgroundColor: 'transparent' },
            }}
          >
            View all services
          </Button>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '100%', sm: '1fr', md: '1fr 1fr 1fr' },
            gap: 3,
            width: '100%',
          }}
        >
          {cardsData.map((card) => {
            const isHovered = hoveredCard === card.id;

            return (
              <Box
                key={card.id}
                onMouseEnter={() => setHoveredCard(card.id)}
                onMouseLeave={() => setHoveredCard(null)}
                sx={{
                  width: '100%',
                  height: '350px',
                  position: 'relative',
                  boxSizing: 'border-box',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  p: 4,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease-in-out',
                  borderRadius: '8px', 
                  overflow: 'hidden',
                  
                  backgroundColor: isHovered ? '#f1c40f' : 'transparent',
                  backgroundImage: isHovered 
                    ? 'none' 
                    : `linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.6)), url(${card.img})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                {isHovered ? (
                  <>
                    <Box sx={{ mt: 2 }}>
                      <Typography
                        variant="h5"
                        sx={{ fontWeight: 700, color: '#000000', mb: 2, fontSize: '1.3rem' }}
                      >
                        {card.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: '#333333', lineHeight: 1.6, fontSize: '0.9rem' }}
                      >
                        {card.desc}
                      </Typography>
                    </Box>

                    <Button
                      endIcon={<ArrowForwardIosIcon sx={{ fontSize: '0.8rem !important' }} />}
                      sx={{
                        color: '#000000',
                        justifyContent: 'flex-start',
                        px: 0,
                        fontWeight: 600,
                        textTransform: 'none',
                        width: 'fit-content',
                        '&:hover': { backgroundColor: 'transparent', opacity: 0.7 },
                      }}
                    >
                      Learn more
                    </Button>
                  </>
                ) : (
                  <>
                    <Box /> 
                    <Typography
                      variant="h6"
                      sx={{ fontWeight: 600, color: '#ffffff', zIndex: 2 }}
                    >
                      {card.title}
                    </Typography>
                  </>
                )}
              </Box>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
}
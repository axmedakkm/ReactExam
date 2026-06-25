import React from 'react';
import { Box, Container,  Grid, Typography } from '@mui/material';
import img1 from "../../assets/Home/placeholder.png"
import img2 from "../../assets/Home/placeholder (1).png"

export default function Home5() {
  return (
    <Box
      sx={{
        color: '#ffffff',           
        minHeight: '100vh',
        py: 8,                      
        px: 2,
      }}
    >
      <Container maxWidth="lg">
        
        <Box
          sx={{
            border: '2px solid #bfa15f', 
            borderRadius: '4px',
            p: { xs: 4, md: 6 },
            mb: 8,
            textAlign: 'left',
          }}
        >
          <Typography
            variant="h5"
            component="p"
            sx={{
              fontStyle: 'italic',
              fontWeight: 300,
              lineHeight: 1.6,
              mb: 2,
              fontSize: { xs: '1.2rem', md: '1.5rem' },
            }}
          >
            “Don’t limit yourself. Many people limit themselves to what they think they can do. 
            You can go as far as your mind lets you. What you believe, remember, you can achieve.”
          </Typography>
          <Typography
            variant="subtitle1"
            component="span"
            sx={{
              color: '#bfa15f', 
              fontWeight: 'bold',
              fontSize: '1.1rem',
            }}
          >
            — Mary Kay Ash
          </Typography>
        </Box>

        <Grid container spacing={4}>
          
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              component="img"
              src={img1} 
              alt="Interior design"
              sx={{
                width: '100%',
                height: 'auto',
                display: 'block',
                mb: 4,
              }}
            />
            <Typography
              variant="body1"
              sx={{
                color: '#cccccc', 
                lineHeight: 1.7,
                textAlign: 'justify',
              }}
            >
              Sed in sem pellentesque, eleifend erat vitae, tincidunt turpis. 
              Pellentesque augue elit, rutrum sit amet commodo vel, porta quis purus. 
              Nullam faucibus, odio eu bibendum auctor, eros dolor aliquet purus, 
              sit amet pellentesque neque est id tortor. In egestas, erat a dapibus 
              dapibus, mi augue ornare lorem, nec pretium ligula purus nec tellus. 
              Aenean a scelerisque nisi. Nullam pretium fermentum nunc, feugiat 
              placerat urna rutrum eget. Nullam mattis justo consequat risus.
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              component="img"
              src={img2} 
              alt="Pool area"
              sx={{
                width: '100%',
                height: 'auto',
                display: 'block',
                mb: 4,
              }}
            />
            <Typography
              variant="body1"
              sx={{
                color: '#cccccc',
                lineHeight: 1.7,
                textAlign: 'justify',
              }}
            >
              Vivamus non diam vel lorem efficitur mattis in gravida ante. 
              Ut ullamcorper dapibus ante, eu tincidunt orci feugiat vel. 
              Curabitur eget lectus lectus. Pellentesque malesuada, felis at 
              accumsan interdum, nisl mi fermentum est, eu suscipit dui lorem a dui. 
              Aliquam rhoncus risus in leo vestibulum efficitur. Suspendisse tortor 
              quam, faucibus a lacinia a, bibendum vitae quam. Suspendisse blandit 
              in diam in rhoncus.
            </Typography>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
}
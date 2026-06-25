import React, { useState } from 'react';
import { Box, Container, Typography, Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const faqData = [
  {
    id: 'panel1',
    question: 'The largest and oldest Quotations Page on the Web with about 30 categories',
    answer: 'Sed in sem pellentesque, eleifend erat vitae, tincidunt turpis. Pellentesque augue elit, rutrum sit amet commodo vel, porta quis purus. Nullam faucibus, odio eu bibendum auctor, eros dolor aliquet purus, sit amet pellentesque neque est id tortor. In egestas, erat a dapibus dapibus, mi augue ornare lorem, nec pretium ligula purus nec tellus. Aenean a scelerisque nisi. Nullam pretium fermentum nunc, feugiat placerat urna rutrum eget. Nullam mattis justo consequat risus. Donec imperdiet enim id efficitur pharetra. Nam sollicitudin at est eget auctor. Ut sed ante quis nulla tincidunt auctor. Quisque accumsan pretium tincidunt. Etiam viverra ultrices est vitae suscipit. Pellentesque elementum purus non nisl pharetra consequat. Nunc in venenatis orci.'
  },
  {
    id: 'panel2',
    question: 'A huge collection of inspirational quotes, thoughts of greatest minds in history',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.'
  },
  {
    id: 'panel3',
    question: 'Quotations from the great works of literature',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.'
  },
  {
    id: 'panel4',
    question: 'Read quotes and sayings from famous people in history',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.'
  },
  {
    id: 'panel5',
    question: 'Collected quotes from Albert Einstein',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.'
  }
];

export default function Home9() {
  const [expanded, setExpanded] = useState(false);

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <Box
      sx={{
        color: '#ffffff',
        py: { xs: 8, md: 10 },
        px: 2,
      }}
    >
      <Container maxWidth="lg">
        
        <Typography
          variant="h2"
          component="h2"
          sx={{
            fontWeight: 700,
            fontSize: { xs: '2.5rem', md: '3.5rem' },
            mb: 4,
            letterSpacing: '1px'
          }}
        >
          FAQ
        </Typography>

        <Box sx={{ borderTop: '1px solid #3a3a3a' }}>
          {faqData.map((item) => (
            <Accordion
              key={item.id}
              expanded={expanded === item.id}
              onChange={handleChange(item.id)}
              disableGutters
              elevation={0}
              sx={{
                backgroundColor: 'transparent',
                color: '#ffffff',
                borderBottom: '1px solid #3a3a3a', 
                '&:before': { display: 'none' }, 
              }}
            >
              <AccordionSummary
                expandIcon={
                  <ExpandMoreIcon 
                    sx={{ 
                      color: '#bfa15f', 
                      fontSize: '1.8rem',
                      transform: expanded === item.id ? 'rotate(180deg)' : 'rotate(-90deg)',
                      transition: 'transform 0.3s ease'
                    }} 
                  />
                }
                sx={{
                  px: 0,
                  py: 1,
                  '& .MuiAccordionSummary-content': {
                    my: 1,
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: { xs: '0.95rem', md: '1.1rem' },
                    fontWeight: 400,
                    color: expanded === item.id ? '#ffffff' : '#dddddd',
                    transition: 'color 0.3s ease',
                    pr: 2
                  }}
                >
                  {item.question}
                </Typography>
              </AccordionSummary>

              <AccordionDetails sx={{ px: { xs: 2, md: 4 }, pb: 3, pt: 1 }}>
                <Typography
                  sx={{
                    color: '#aaaaaa', 
                    lineHeight: 1.8,
                    fontSize: { xs: '0.85rem', md: '0.95rem' },
                    textAlign: 'justify'
                  }}
                >
                  {item.answer}
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>

      </Container>
    </Box>
  );
}
import React from 'react';
import { Box, Container, Typography, Grid, Link } from '@mui/material';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import img1 from "../../assets/Home/350x350.png";
import img2 from "../../assets/Home/350x350 (1).png";

const articlesData = [
    {
        id: 1,
        title: 'Discover Architecture',
        date: 'Jule 03, 2022',
        description: 'Projects for many large domestic and foreign corporations, enterprises in many fields such as architecture, interior planning.',
        image: img1,
        showAsTextOnMobile: false, 
    },
    {
        id: 2,
        title: 'Discover Architecture',
        date: 'Jule 03, 2022',
        description: 'Projects for many large domestic and foreign corporations, enterprises in many fields such as architecture, interior planning.',
        image: img1,
        showAsTextOnMobile: true, 
    },
    {
        id: 3,
        title: 'Discover Architecture',
        date: 'Jule 03, 2022',
        description: 'Projects for many large domestic and foreign corporations, enterprises in many fields such as architecture, interior planning.',
        image: img2,
        showAsTextOnMobile: false,
    }
];

export default function Home7() {
    return (
        <Box
            sx={{
                color: '#ffffff',
                py: { xs: 6, md: 10 },
                px: 2,
            }}
        >
            <Container maxWidth="lg">

                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        mb: 6,
                    }}
                >
                    <Typography
                        variant="h3"
                        component="h2"
                        sx={{
                            fontWeight: 700,
                            fontSize: { xs: '1.8rem', sm: '2.5rem', md: '3rem' },
                        }}
                    >
                        Useful articles
                    </Typography>

                    <Link
                        href="#"
                        underline="none"
                        sx={{
                            color: '#888888',
                            display: 'flex',
                            alignItems: 'center',
                            fontSize: '0.9rem',
                            transition: 'color 0.3s',
                            '&:hover': { color: '#ffffff' },
                        }}
                    >
                        View all articles
                        <ArrowForwardIosIcon sx={{ fontSize: '0.75rem', ml: 1 }} />
                    </Link>
                </Box>

                <Grid container spacing={3}>
                    {articlesData.map((article) => (
                        <Grid size={{ xs: 12, sm: 6, md: 4 }} key={article.id}>

                            <Box
                                sx={{
                                    position: 'relative',
                                    height: '380px',
                                    overflow: 'hidden',
                                    cursor: 'pointer',
                                    backgroundColor: '#242424',
                                    borderColor: {
                                        xs: article.showAsTextOnMobile ? '#bfa15f' : '#3a3a3a',
                                        md: '#3a3a3a'
                                    },
                                    borderStyle: 'solid',
                                    borderWidth: '1px',
                                    transition: 'all 0.3s ease',

                                    '&:hover': {
                                        borderColor: '#bfa15f',
                                    },
                                    '&:hover .article-img': {
                                        transform: 'scale(1.05)',
                                        filter: 'brightness(0.15)',
                                    },
                                    '&:hover .hover-content': {
                                        opacity: 1,
                                        transform: 'translateY(0)',
                                    },
                                    '&:hover .title-normal': {
                                        opacity: 0,
                                    }
                                }}
                            >
                                <Box
                                    className="article-img"
                                    component="img"
                                    src={article.image}
                                    alt={article.title}
                                    sx={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        transition: 'all 0.4s ease-in-out',
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        zIndex: 1,
                                        display: {
                                            xs: article.showAsTextOnMobile ? 'none' : 'block',
                                            md: 'block'
                                        }
                                    }}
                                />

                                <Box
                                    className="hover-content"
                                    sx={{
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        right: 0,
                                        bottom: 0,
                                        p: 4,
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'space-between',
                                        zIndex: 2,
                                        transition: 'all 0.4s ease-in-out',

                                        opacity: {
                                            xs: article.showAsTextOnMobile ? 1 : 0,
                                            md: 0
                                        },
                                        transform: {
                                            xs: article.showAsTextOnMobile ? 'translateY(0)' : 'translateY(20px)',
                                            md: 'translateY(20px)'
                                        }
                                    }}
                                >
                                    <Box>
                                        <Typography
                                            variant="caption"
                                            sx={{ color: '#888888', display: 'block', mb: 2 }}
                                        >
                                            {article.date}
                                        </Typography>
                                        <Typography
                                            variant="h5"
                                            sx={{ fontWeight: 600, mb: 2, fontSize: '1.35rem', color: '#ffffff' }}
                                        >
                                            {article.title}
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            sx={{ color: '#aaaaaa', lineHeight: 1.6 }}
                                        >
                                            {article.description}
                                        </Typography>
                                    </Box>

                                    <Link
                                        href="#"
                                        underline="none"
                                        sx={{
                                            color: '#bfa15f',
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            fontWeight: 600,
                                            fontSize: '0.9rem',
                                        }}
                                    >
                                        Learn more
                                        <ArrowForwardIosIcon sx={{ fontSize: '0.7rem', ml: 1 }} />
                                    </Link>
                                </Box>

                                <Box
                                    className="title-normal"
                                    sx={{
                                        position: 'absolute',
                                        bottom: 25,
                                        left: 25,
                                        right: 25,
                                        zIndex: 1,
                                        transition: 'opacity 0.3s ease',
                                        display: {
                                            xs: article.showAsTextOnMobile ? 'none' : 'block',
                                            md: 'block'
                                        }
                                    }}
                                >
                                    <Typography
                                        variant="h6"
                                        sx={{
                                            fontWeight: 600,
                                            textShadow: '2px 2px 10px rgba(0,0,0,0.9)',
                                            color: '#ffffff'
                                        }}
                                    >
                                        {article.title}
                                    </Typography>
                                </Box>

                            </Box>
                        </Grid>
                    ))}
                </Grid>

            </Container>
        </Box>
    );
}
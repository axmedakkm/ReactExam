import React from 'react';
import { Box, Typography } from '@mui/material';

import imgLeftTop from '../../assets/Apartment/540x302.png';
import imgLeftBottom from '../../assets/Apartment/530x302.png';
import imgRightLong from '../../assets/Apartment/540x634.png';

export default function Apartment4() {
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
                    gap: { xs: 6, md: 8 },
                }}
            >

                <Box
                    sx={{
                        width: '100%',
                        display: 'flex',
                        flexDirection: { xs: 'column', md: 'row' },
                        gap: 3,
                    }}
                >
                    <Box
                        sx={{
                            flex: 1,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 3,
                            width: '100%',
                        }}
                    >
                        <Box
                            component="img"
                            src={imgLeftTop}
                            alt="Dubai Cityscape Night"
                            sx={{
                                width: '100%',
                                height: { xs: '250px', sm: '320px', md: '340px' },
                                objectFit: 'cover',
                                transition: 'transform 0.3s ease',
                                '&:hover': { transform: 'scale(1.01)' },
                            }}
                        />

                        <Box
                            component="img"
                            src={imgLeftBottom}
                            alt="Dubai Coastline Sunset"
                            sx={{
                                width: '100%',
                                height: { xs: '250px', sm: '320px', md: '340px' },
                                objectFit: 'cover',
                                transition: 'transform 0.3s ease',
                                '&:hover': { transform: 'scale(1.01)' },
                            }}
                        />
                    </Box>

                    <Box
                        sx={{
                            flex: 1,
                            width: '100%',
                        }}
                    >
                        <Box
                            component="img"
                            src={imgRightLong}
                            alt="Dubai Beach and Sea"
                            sx={{
                                width: '100%',
                                height: { xs: '350px', sm: '500px', md: '704px' },
                                objectFit: 'cover',
                                transition: 'transform 0.3s ease',
                                '&:hover': { transform: 'scale(1.01)' },
                            }}
                        />
                    </Box>
                </Box>

                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: { xs: 'column', sm: 'row' },
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: { xs: 4, sm: 8, md: 12 }, 
                        mt: 2,
                        width: '100%',
                    }}
                >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Typography
                            sx={{
                                fontSize: { xs: '2.5rem', md: '3.2rem' },
                                fontWeight: 700,
                                color: '#f1c40f', 
                                lineHeight: 1,
                            }}
                        >
                            20
                        </Typography>
                        <Typography
                            sx={{
                                fontSize: '0.75rem',
                                fontWeight: 600,
                                color: '#ffffff',
                                lineHeight: 1.3,
                                letterSpacing: '0.5px',
                                textTransform: 'uppercase',
                                maxWidth: '80px',
                            }}
                        >
                            Years Working
                        </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Typography
                            sx={{
                                fontSize: { xs: '2.5rem', md: '3.2rem' },
                                fontWeight: 700,
                                color: '#f1c40f',
                                lineHeight: 1,
                            }}
                        >
                            7
                        </Typography>
                        <Typography
                            sx={{
                                fontSize: '0.75rem',
                                fontWeight: 600,
                                color: '#ffffff',
                                lineHeight: 1.3,
                                letterSpacing: '0.5px',
                                textTransform: 'uppercase',
                                maxWidth: '80px',
                            }}
                        >
                            Talanted Managers
                        </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                            <Typography
                                sx={{
                                    fontSize: { xs: '2.5rem', md: '3.2rem' },
                                    fontWeight: 700,
                                    color: '#f1c40f',
                                    lineHeight: 1,
                                }}
                            >
                                100
                            </Typography>
                            <Typography
                                sx={{
                                    fontSize: { xs: '1.2rem', md: '1.6rem' },
                                    fontWeight: 700,
                                    color: '#f1c40f',
                                    lineHeight: 1,
                                    ml: 0.3,
                                }}
                            >
                                +
                            </Typography>
                        </Box>
                        <Typography
                            sx={{
                                fontSize: '0.75rem',
                                fontWeight: 600,
                                color: '#ffffff',
                                lineHeight: 1.3,
                                letterSpacing: '0.5px',
                                textTransform: 'uppercase',
                                maxWidth: '80px',
                            }}
                        >
                            Complitly Projects
                        </Typography>
                    </Box>
                </Box>

            </Box>
        </Box>
    );
}
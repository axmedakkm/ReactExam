import { useState, useId } from "react";
import { Box, Button, IconButton, Menu, MenuItem, Typography } from "@mui/material";
import image1 from "../assets/Header/Logo (17).png";
import CloseIcon from "@mui/icons-material/Close";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { NavLink, Outlet, useNavigate } from 'react-router';
import Footer from "./Footer";
import MenuIcon from "@mui/icons-material/Menu";

const Layout = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [mobileBuyOpen, setMobileBuyOpen] = useState(false);
    const navigate = useNavigate();
    const id = useId();
    const buttonId = `${id}-button`;
    const menuId = `${id}-menu`;

    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);

    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleMenuClick = (route) => {
        handleClose();
        navigate(route);
    };

    return (
        <>
            <Box
                component="header"
                sx={{
                    width: "100%",
                    color: "white",
                    px: { xs: 2, sm: 4, md: 6 },
                    py: 2
                }}
            >
                <Box
                    sx={{
                        maxWidth: "1350px",
                        margin: "0 auto",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center"
                    }}
                >
                    <Box sx={{ display: "flex", gap: "50px" }}>


                        <Box
                            sx={{
                                borderLeft: "2px solid #F9C942",
                                pl: 2,
                                py: 0.5,
                                position: "relative",
                                "&::before": {
                                    content: '""',
                                    position: "absolute",
                                    top: 0,
                                    left: 0,
                                    width: "25px",
                                    height: "2px",
                                    backgroundColor: "#F9C942"
                                },
                                "&::after": {
                                    content: '""',
                                    position: "absolute",
                                    bottom: 0,
                                    left: 0,
                                    width: "25px",
                                    height: "2px",
                                    backgroundColor: "#F9C942"
                                }
                            }}
                        >
                            <NavLink to="/Home" style={{ textDecoration: 'none', color: 'white' }}>
                                <Typography variant="h6" sx={{ fontWeight: "bold", lineHeight: 1.1 }}>
                                    DubaiRealty
                                </Typography>
                                <Typography variant="caption" sx={{ color: "#aaa", fontSize: "10px", display: "block" }}>
                                    Real Estate
                                </Typography>
                            </NavLink>
                        </Box>

                        <Box
                            component="nav"
                            sx={{
                                display: { xs: "none", lg: "flex" },
                                alignItems: "center",
                                gap: "30px"
                            }}
                        >
                            <Box sx={{ position: "relative" }}>
                                <Button
                                    id={buttonId}
                                    aria-controls={open ? menuId : undefined}
                                    aria-haspopup="true"
                                    aria-expanded={open}
                                    onClick={handleClick} 
                                    sx={{ color: 'white', textTransform: 'uppercase', fontWeight: 'normal' }}
                                >
                                    BUY
                                </Button>
                                <Menu
                                    id={menuId}
                                    anchorEl={anchorEl}
                                    open={open}
                                    onClose={handleClose}
                                    anchorOrigin={{
                                        vertical: 'bottom',
                                        horizontal: 'left',
                                    }}
                                    transformOrigin={{
                                        vertical: 'top',
                                        horizontal: 'left',
                                    }}
                                >
                                    <MenuItem onClick={() => handleMenuClick("/profile")}>Category number one</MenuItem>
                                    <MenuItem onClick={() => handleMenuClick("/Apartment")}>Apartments in Dubai</MenuItem>
                                    <MenuItem onClick={() => handleMenuClick("/logout")}>Category number twenty five</MenuItem>
                                </Menu>
                            </Box>

                            <NavLink to="/ShopPage" className={({ isActive }) => isActive ? 'text-yellow-300' : 'text-white'}>BLOG</NavLink>
                            <NavLink to="/Plant" className={({ isActive }) => isActive ? 'text-yellow-300' : 'text-white'}>ABOUT</NavLink>
                            <NavLink to="/Blogs" className={({ isActive }) => isActive ? 'text-yellow-300' : 'text-white'}>CONTACT</NavLink>
                        </Box>
                    </Box>

                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: { xs: "15px", sm: "25px", md: "40px" },
                            ml: "auto"
                        }}
                    >
                        <Button
                            sx={{
                                bgcolor: "#F9C942",
                                color: "black",
                                fontWeight: "600",
                                px: 3,
                                textTransform: "none",
                                borderRadius: "2px",
                                display: { xs: "none", sm: "block" },
                                "&:hover": { bgcolor: "#e0b336" }
                            }}
                        >
                            Book a consultation
                        </Button>

                        <Box sx={{ display: { xs: "none", sm: "flex" }, gap: "10px", fontSize: "14px" }}>
                            <Typography style={{ color: "#F9C942", textDecoration: "none", fontWeight: "bold" }}>EN</Typography>
                            <Typography style={{ color: "#888", textDecoration: "none" }}>RU</Typography>
                        </Box>

                        <Typography
                            sx={{
                                fontSize: "14px",
                                fontWeight: "500",
                                display: { xs: "none", sm: "block" }
                            }}
                        >
                            +7 (212) 674-25-10
                        </Typography>

                        <Box>
                            <IconButton
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                sx={{
                                    color: "white",
                                    zIndex: 110,
                                    position: "relative",
                                    display: { xs: "block", lg: "none" }
                                }}
                            >
                                {mobileMenuOpen ? (
                                    <CloseIcon sx={{ fontSize: "28px" }} />
                                ) : (
                                    <MenuIcon sx={{ fontSize: "28px" }} />
                                )}
                            </IconButton>

                            {mobileMenuOpen && (
                                <Box
                                    sx={{
                                        position: "fixed",
                                        top: 0,
                                        left: 0,
                                        width: "100vw",
                                        height: "100vh",
                                        backgroundColor: "#222222",
                                        zIndex: 100,
                                        pt: 12, 
                                        px: 3,
                                        display: "flex",
                                        flexDirection: "column",
                                        justifyContent: "space-between",
                                        overflowY: "auto"
                                    }}
                                >
                                    <Box sx={{ display: "flex", flexDirection: "column", gap: 3, alignItems: "flex-start" }}>

                                        <Box sx={{ width: "100%" }}>
                                            <Box
                                                onClick={() => setMobileBuyOpen(!mobileBuyOpen)}
                                                sx={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: 1,
                                                    cursor: "pointer",
                                                    color: mobileBuyOpen ? "#F9C942" : "white"
                                                }}
                                            >
                                                <Typography sx={{ fontSize: "32px", fontWeight: "bold" }}>
                                                    BUY
                                                </Typography>
                                                {mobileBuyOpen ? <KeyboardArrowUpIcon sx={{ fontSize: "28px" }} /> : <KeyboardArrowDownIcon sx={{ fontSize: "28px" }} />}
                                            </Box>

                                            {mobileBuyOpen && (
                                                <Box sx={{ display: "flex", flexDirection: "column", gap: 2, pl: 2, mt: 1 }}>
                                                    <NavLink to="/category-1" style={{ color: "#eee", textDecoration: "none", fontSize: "16px" }} onClick={() => setMobileMenuOpen(false)}>Category number one</NavLink>
                                                    <NavLink to="/Apartment" style={{ color: "#eee", textDecoration: "none", fontSize: "16px" }} onClick={() => setMobileMenuOpen(false)}>Apartments in Dubai</NavLink>
                                                    <NavLink to="/category-25" style={{ color: "#eee", textDecoration: "none", fontSize: "16px" }} onClick={() => setMobileMenuOpen(false)}>Category number twenty five</NavLink>
                                                </Box>
                                            )}
                                        </Box>

                                        <NavLink to="/ShopPage" style={{ textDecoration: "none", color: "white", fontSize: "32px", fontWeight: "bold" }} onClick={() => setMobileMenuOpen(false)}>BLOG</NavLink>
                                        <NavLink to="/Plant" style={{ textDecoration: "none", color: "white", fontSize: "32px", fontWeight: "bold" }} onClick={() => setMobileMenuOpen(false)}>ABOUT</NavLink>
                                        <NavLink to="/Blogs" style={{ textDecoration: "none", color: "white", fontSize: "32px", fontWeight: "bold" }} onClick={() => setMobileMenuOpen(false)}>CONTACT</NavLink>
                                    </Box>

                                    <Box
                                        sx={{
                                            display: "flex",
                                            flexDirection: "column",
                                            alignItems: "center",
                                            gap: 3,
                                            width: "100%",
                                            borderTop: "1px solid #333",
                                            pt: 4,
                                            pb: 6
                                        }}
                                    >
                                        <Button sx={{ bgcolor: "#F9C942", color: "black", fontWeight: "600", width: "100%", py: 1.5, borderRadius: "2px" }}>
                                            Book a consultation
                                        </Button>
                                        <Typography sx={{ fontSize: "16px", fontWeight: "500", color: "white" }}>
                                            +7 (212) 674-25-10
                                        </Typography>
                                        <Box sx={{ display: "flex", gap: 1.5, fontSize: "16px" }}>
                                            <Typography style={{ color: "#F9C942", fontWeight: "bold" }}>EN</Typography>
                                            <Typography style={{ color: "#888" }}>RU</Typography>
                                        </Box>
                                    </Box>

                                </Box>
                            )}
                        </Box>
                    </Box>
                </Box>
            </Box>

            <div>
                <Outlet />
            </div>
            
            <Footer />
        </>
    );
}

export default Layout;
import { Box, Container, Typography, Link } from "@mui/material";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import YouTubeIcon from "@mui/icons-material/YouTube";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import img1 from "../../assets/Home/slider1.png";

const Home1 = () => {
  const bgImage = img1; 

  return (
    <Box
      component="main"
      sx={{
        maxWidth: "1400px",
        margin: "auto",
        minHeight: "100vh",
        backgroundImage: `radial-gradient(circle, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.7) 100%), url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        color: "#fff",
        overflow: "hidden"
      }}
    >
      

      <Box 
        sx={{ 
          position: "absolute", 
          right: "20px", 
          top: "40px", 
          display: { xs: "none", md: "flex" }, 
          flexDirection: "column", 
          gap: 2,
          opacity: 0.8
        }}
      >
        <FacebookIcon sx={{ fontSize: 18, cursor: "pointer", "&:hover": { color: "#F9C942" } }} />
        <TwitterIcon sx={{ fontSize: 18, cursor: "pointer", "&:hover": { color: "#F9C942" } }} />
        <YouTubeIcon sx={{ fontSize: 18, cursor: "pointer", "&:hover": { color: "#F9C942" } }} />
        <InstagramIcon sx={{ fontSize: 18, cursor: "pointer", "&:hover": { color: "#F9C942" } }} />
        <LinkedInIcon sx={{ fontSize: 18, cursor: "pointer", "&:hover": { color: "#F9C942" } }} />
      </Box>

      <Container maxWidth="lg" sx={{ flexGrow: 1, display: "flex", alignItems: "center", mt: { xs: 15, md: 8 }, mb: 4 }}>
        <Box 
          sx={{ 
            borderLeft: "2px solid #F9C942", 
            pl: { xs: 2, md: 4 }, 
            py: 2,
            position: "relative",
            width: "100%",
            "&::before": {
              content: '""',
              position: "absolute",
              top: 0,
              left: 0,
              width: "40px",
              height: "2px",
              backgroundColor: "#F9C942"
            },
            "&::after": {
              content: '""',
              position: "absolute",
              bottom: 0,
              left: 0,
              width: "40px",
              height: "2px",
              backgroundColor: "#F9C942"
            }
          }}
        >
          <Typography variant="overline" sx={{ letterSpacing: 2, color: "#ccc", display: "block", mb: 1, fontSize: { xs: "10px", md: "12px" } }}>
            LOREM IPSUM
          </Typography>
          
          <Typography 
            variant="h1" 
            sx={{ 
              fontWeight: 700, 
              fontSize: { xs: "2.2rem", sm: "3.5rem", md: "4.5rem" }, 
              lineHeight: 1.2,
              mb: 3 
            }}
          >
            Welcome Home <br />
            <span style={{ color: "#F9C942" }}>To</span> Luxury
          </Typography>

          <Link 
            href="#" 
            underline="none" 
            sx={{ 
              color: "#fff", 
              display: "inline-flex", 
              alignItems: "center", 
              gap: 1, 
              fontSize: "14px", 
              fontWeight: "bold",
              "&:hover": { color: "#F9C942" }
            }}
          >
            Book a consultation 
            <ArrowForwardIosIcon sx={{ fontSize: 11 }} />
          </Link>

          <Box sx={{ display: { xs: "flex", md: "none" }, gap: 2, color: "#fff", mt: 4, opacity: 0.9 }}>
            <Typography component="span" sx={{ cursor: "pointer", letterSpacing: 2, fontSize: "12px", fontWeight: "bold" }}>
              PREV
            </Typography>
            <Typography component="span" sx={{ opacity: 0.5 }}>|</Typography>
            <Typography component="span" sx={{ cursor: "pointer", letterSpacing: 2, fontSize: "12px", color: "#888" }}>
              NEXT
            </Typography>
          </Box>
        </Box>
      </Container>

      <Box sx={{ width: "100%", display: "flex", flexDirection: { xs: "column", md: "row" }, alignItems: "flex-end" }}>
        
        <Box sx={{ p: 4, display: { xs: "none", md: "flex" }, gap: 2, color: "#fff", opacity: 0.7, minWidth: "250px" }}>
          <Typography component="span" sx={{ cursor: "pointer", letterSpacing: 2, fontSize: "12px", "&:hover": { color: "#F9C942" } }}>
            PREV
          </Typography>
          <Typography component="span" sx={{ opacity: 0.5 }}>|</Typography>
          <Typography component="span" sx={{ cursor: "pointer", letterSpacing: 2, fontSize: "12px", "&:hover": { color: "#F9C942" } }}>
            NEXT
          </Typography>
        </Box>

        <Box 
          sx={{ 
            backgroundColor: "#1E1E1E", 
            width: "100%",
            display: "flex", 
            flexDirection: { xs: "flex", sm: "row", md: "row" }, 
            justifyContent: "space-between",
            gap: { xs: 3, md: 4 }, 
            p: { xs: 4, md: 4 },
            borderTop: { xs: "1px solid #333", md: "none" }
          }}
        >
          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
            <Typography variant="h3" sx={{ color: "#F9C942", fontWeight: "bold", fontSize: { xs: "2.5rem", md: "3rem" }, lineHeight: 1 }}>01</Typography>
            <Typography variant="body2" sx={{ fontWeight: "bold", mt: 1 }}>Lorem Ipsum</Typography>
            <Typography variant="caption" sx={{ color: "#aaa" }}>Dolorem apset</Typography>
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
            <Typography variant="h3" sx={{ color: "#fff", fontWeight: "bold", fontSize: { xs: "2.5rem", md: "3rem" }, lineHeight: 1 }}>02</Typography>
            <Typography variant="body2" sx={{ fontWeight: "bold", mt: 1 }}>Lorem Ipsum</Typography>
            <Typography variant="caption" sx={{ color: "#aaa" }}>Dolorem apset</Typography>
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
            <Typography variant="h3" sx={{ color: "#fff", fontWeight: "bold", fontSize: { xs: "2.5rem", md: "3rem" }, lineHeight: 1 }}>03</Typography>
            <Typography variant="body2" sx={{ fontWeight: "bold", mt: 1 }}>Lorem Ipsum</Typography>
            <Typography variant="caption" sx={{ color: "#aaa" }}>Dolorem apset</Typography>
          </Box>
        </Box>

      </Box>
    </Box>
  );
};

export default Home1;
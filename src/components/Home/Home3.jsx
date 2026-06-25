import React from "react";
import { Box, Container, Typography } from "@mui/material";

const Home3 = () => {
  return (
    <Box
      sx={{
        // backgroundColor: "#222222", 
        color: "#ffffff",
        py: { xs: 6, sm: 8, md: 10 }, 
        display: "flex",
        maxWidth:"1400px",
        margin:"auto",
        justifyContent: "center",
      }}
    >
      <Container
        sx={{
          maxWidth: "900px !important",
          display: "flex",
          flexDirection: "column",
          alignItems: { xs: "center", sm: "center" }, 
          px: { xs: 2, sm: 4, md: 6 },
        }}
      >
        <Typography
          variant="subtitle2"
          sx={{
            color: "#F9C942", 
            fontWeight: "600",
            textTransform: "lowercase", 
            mb: 2,
            fontSize: { xs: "13px", sm: "14px", md: "16px" },
            fontFamily: "sans-serif",
            letterSpacing: "0.5px",
            "&::first-letter": {
              textTransform: "uppercase" 
            }
          }}
        >
          Our expertise
        </Typography>

        <Typography
          variant="h2"
          sx={{
            fontWeight: "700",
            fontFamily: "sans-serif",
            width:"1000px",
            lineHeight: { xs: 1.2, sm: 1.3, md: 1.4 },
            fontSize: { xs: "24px", sm: "32px", md: "48px" },
            maxWidth: { xs: "100%", sm: "85%", md: "60%" }, 
            mb: { xs: 3, sm: 4 },
          }}
        >
          "The best apartment in Dubai" we will find your dream
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: "#aaaaaa", 
            fontFamily: "sans-serif",
            fontWeight: "400",
            lineHeight: 1.8,
            fontSize: { xs: "13px", sm: "14px", md: "15px" },
            maxWidth: { xs: "100%", sm: "95%", md: "75%" },
          }}
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse nibh massa,
          euismod ut libero id, blandit posuere augue. Morbi porta volutpat diam egestas
          ultrices. Phasellus tempus fringilla neque, nec viverra orci tristique vel. In efficitur
          vehicula magna, varius pellentesque nisl vehicula vel. Aenean vel sem ac elit
          commodo finibus in nec massa. Nulla facilisi. Nulla vestibulum venenatis
          sollicitudin. Etiam auctor mollis justo eu tincidunt. Aliquam varius varius tortor.
          Cras id venenatis sem. Quisque ut risus ex. Sed et tempor massa. Praesent ac
          eros hendrerit, congue justo ac, molestie urna. Fusce nec neque vitae dolor
          dapibus elementum. Maecenas nec orci quis sem condimentum dapibus varius a
          lorem. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </Typography>
      </Container>
    </Box>
  );
};

export default Home3;
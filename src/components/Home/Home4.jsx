import React, { useRef, useState } from "react";
import { Box, Container, IconButton } from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";

const Home4 = () => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleVideoClick = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  return (
    <Box
      sx={{
        py: { xs: 4, md: 8 },
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Container maxWidth="lg">
        <Box
          onClick={handleVideoClick}
          sx={{
            position: "relative",
            width: "100%",
            borderRadius: "4px",
            overflow: "hidden",
            cursor: "pointer",
            boxShadow: "0px 10px 30px rgba(0,0,0,0.5)",
            aspectRatio: "16/9",
            backgroundColor: "#000",
          }}
        >
          <video
            ref={videoRef}
            src="https://www.w3schools.com/html/mov_bbb.mp4" 
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
            loop
            playsInline
          />

          <Box
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              background: isPlaying
                ? "rgba(0, 0, 0, 0)"
                : "rgba(0, 0, 0, 0.3)", 
              transition: "background 0.3s ease",
              "&:hover": {
                background: "rgba(0, 0, 0, 0.2)",
                "& .play-btn": {
                  transform: "scale(1.1)",
                },
              },
            }}
          >
            <IconButton
              className="play-btn"
              sx={{
                backgroundColor: "#F9C942",
                color: "#222222",
                width: { xs: 50, sm: 70, md: 80 },
                height: { xs: 50, sm: 70, md: 80 },
                transition: "transform 0.3s ease, background-color 0.3s ease",
                "&:hover": {
                  backgroundColor: "#F9C942",
                },
              }}
            >
              {isPlaying ? (
                <PauseIcon sx={{ fontSize: { xs: 25, sm: 35, md: 40 } }} />
              ) : (
                <PlayArrowIcon sx={{ fontSize: { xs: 35, sm: 45, md: 50 } }} />
              )}
            </IconButton>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Home4;
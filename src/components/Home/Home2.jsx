import React, { useState } from "react";
import { Box, Container, Typography, Tab, Tabs, Button } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import img1 from "../../assets/Home/428x573.png"
import img2 from "../../assets/Home/428x573 (1).png"
import img3 from "../../assets/Home/Group 130.png"

const localBackendProjects = [
  {
    id: 1,
    title: "Villas",
    category: "building",
    image: img1,
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Consequat molestie integer aliquam consectetur.",
  },
  {
    id: 2,
    title: "Dubai Luxury House",
    category: "building",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=600",
    description: "Faucibus vitae dui massa tellus magna sit. Lorem ipsum dolor sit amet, consectetur adipiscing.",
  },
  {
    id: 3,
    title: "Houses",
    category: "building",
    image: img3,
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Consequat molestie integer aliquam.",
  },
  {
    id: 4,
    title: "Modern Interior",
    category: "interior",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=600",
    description: "Consequat molestie integer aliquam consectetur. Faucibus vitae dui massa tellus magna sit.",
  },
  {
    id: 5,
    title: "Apartments",
    category: "interior",
    image: img2,
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Faucibus vitae dui massa tellus magna sit.",
  },
];

const Home2 = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const handleCategoryChange = (event, newValue) => {
    setSelectedCategory(newValue);
  };

  const filteredProjects = localBackendProjects.filter(
    (project) => selectedCategory === "all" || project.category === selectedCategory
  );

  return (
    <Box sx={{ 
        color: "#fff", 
        py: 8,
        maxWidth:"1400px",
        margin:"auto" 
        }}>
      <Container maxWidth="xl">
        
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-evenly",
            alignItems: "center",
            mb: 5,
            gap: 2,
          }}
        >
          <Typography variant="h4" sx={{ fontWeight: "700", fontFamily: "sans-serif" }}>
            Latest projects
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
            <Tabs
              value={selectedCategory}
              onChange={handleCategoryChange}
              textColor="inherit"
              TabIndicatorProps={{ style: { display: "none" } }} 
              sx={{
                "& .MuiTab-root": {
                  textTransform: "none",
                  fontSize: "14px",
                  minWidth: "auto",
                  mx: 1,
                  color: "#aaa",
                  "&.Mui-selected": { color: "#F9C942", fontWeight: "bold" },
                },
              }}
            >
              <Tab value="all" label="All" />
              <Tab value="building" label="Building" />
              <Tab value="interior" label="Interior" />
            </Tabs>

            <Button
              sx={{
                color: "#666",
                textTransform: "none",
                fontSize: "14px",
                fontStyle: "italic",
                "&:hover": { color: "#fff" },
              }}
            >
              View all projects
            </Button>
          </Box>
        </Box>

        <Box
          sx={{
            "& .swiper-pagination-bullet": { backgroundColor: "#666", opacity: 1 },
            "& .swiper-pagination-bullet-active": { backgroundColor: "#F9C942" },
            pb: 4,
          }}
        >
          <Swiper
            modules={[Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            pagination={{ clickable: true }}
            breakpoints={{
              600: { slidesPerView: 2 },
              960: { slidesPerView: 3 },
              1280: { slidesPerView: 4 }, 
            }}
          >
            {filteredProjects.map((project) => (
              <SwiperSlide key={project.id}>
                <Box
                  sx={{
                    position: "relative",
                    height: "450px",
                    cursor: "pointer",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-end",
                    p: 3,
                    transition: "all 0.4s ease-in-out", 
                    backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0)), url(${project.image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    
                    "&:hover": {
                      backgroundImage: "none",
                      backgroundColor: "#F9C942",
                      color: "#222222",
                      transform: "translateY(-5px)", 
                      "& .project-desc": { opacity: 1, height: "auto", mt: 2 },
                      "& .project-btn": { opacity: 1 },
                      "& .project-title-default": { display: "none" },
                      "& .project-hover-content": { display: "block" },
                    },
                  }}
                >
                  <Box className="project-title-default">
                    <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                      {project.title}
                    </Typography>
                  </Box>

                  <Box className="project-hover-content" sx={{ display: "none" }}>
                    <Typography variant="h5" sx={{ fontWeight: "bold", mb: 1 }}>
                      {project.title}
                    </Typography>
                    <Typography variant="body2" className="project-desc" sx={{ fontSize: "14px", lineHeight: 1.6 }}>
                      {project.description}
                    </Typography>
                    <Button
                      className="project-btn"
                      sx={{
                        color: "#222222",
                        textTransform: "none",
                        fontWeight: "bold",
                        p: 0,
                        mt: 4,
                        fontSize: "13px",
                        "&:hover": { backgroundColor: "transparent" },
                      }}
                    >
                      See project &gt;
                    </Button>
                  </Box>
                </Box>
              </SwiperSlide>
            ))}
          </Swiper>
        </Box>

      </Container>
    </Box>
  );
};

export default Home2;
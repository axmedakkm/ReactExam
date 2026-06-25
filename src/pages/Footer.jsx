import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Divider,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import { NavLink } from "react-router"; // yoki 'react-router-dom'
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import YouTubeIcon from "@mui/icons-material/YouTube";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

const Footer = () => {
  const footerData = [
    {
      title: "Buy",
      links: [
        "Apartment in Dubai",
        "House in Dubai",
        "Apartments in Dubai",
        "Loft in Dubai",
        "Penthouse in Dubai",
        "Villa in Dubai",
      ],
    },
    {
      title: "Services",
      links: [
        "Property management in Dubai, UAE",
        "Sell property in Dubai, UAE",
        "Rent property in Dubai, UAE",
        "Investments in Dubai, UAE",
        "Real estate for cryptocurrency in Dubai",
        "Moving to Dubai, UAE",
      ],
    },
    {
      title: "Information",
      links: ["Video", "Podcasts", "Laws", "Questions and answers", "Books", "Articles"],
    },
    {
      title: "About company",
      links: ["Jobs", "Story", "Licenses", "Why are we", "Real estate agency"],
    },
  ];

  const socialStyles = {
    color: "#fff",
    fontSize: "18px",
    cursor: "pointer",
    "&:hover": { color: "#F9C942" },
  };

  const accordionStyles = {
    backgroundColor: "transparent",
    color: "#fff",
    boxShadow: "none",
    borderBottom: "1px solid #333333",
    "&:before": { display: "none" }, 
    "&.Mui-expanded": { margin: 0 },
  };

  return (
    <Box
      component="footer"
      sx={{
        color: "white",
        pt: { xs: 4, md: 8 },
        pb: 4,
        width: "100%", 
        maxWidth: "1400px",
        margin: "auto",
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mb: { xs: 4, md: 8 },
          }}
        >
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
                backgroundColor: "#F9C942",
              },
              "&::after": {
                content: '""',
                position: "absolute",
                bottom: 0,
                left: 0,
                width: "25px",
                height: "2px",
                backgroundColor: "#F9C942",
              },
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: "bold", lineHeight: 1.1, letterSpacing: "0.5px" }}>
              DubaiRealty
            </Typography>
            <Typography variant="caption" sx={{ color: "#888", fontSize: "10px", display: "block" }}>
              Real Estate
            </Typography>
          </Box>
        </Box>

        <Grid
          container
          spacing={2}
          sx={{ display: { xs: "none", md: "flex" }, mb: 6, justifyContent: "space-between" }}
        >
          {footerData.map((section, index) => (
            <Grid item md={2.2} key={index}>
              <Typography variant="subtitle1" sx={{ fontWeight: "600", mb: 2.5, fontSize: "15px" }}>
                {section.title}
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                {section.links.map((link, linkIndex) => (
                  <NavLink
                    key={linkIndex}
                    to="#"
                    style={{ color: "#aaa", textDecoration: "none", fontSize: "13px", transition: "0.2s" }}
                    onMouseEnter={(e) => (e.target.style.color = "#F9C942")}
                    onMouseLeave={(e) => (e.target.style.color = "#aaa")}
                  >
                    {link}
                  </NavLink>
                ))}
              </Box>
            </Grid>
          ))}
        </Grid>

        <Box sx={{display:"flex",alignItems:"center"}}>
          <Box sx={{ display: { xs: "block", md: "none" }, mb: 4 }}>
            {footerData.map((section, index) => (
              <Accordion key={index} sx={accordionStyles}>
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon sx={{ color: "#aaa" }} />}
                  sx={{ px: 0, py: 1 }}
                >
                  <Typography sx={{ fontSize: "15px", fontWeight: "500" }}>{section.title}</Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ px: 0, pb: 2, display: "flex", flexDirection: "column", gap: 1.5 }}>
                  {section.links.map((link, linkIndex) => (
                    <NavLink
                      key={linkIndex}
                      to="#"
                      style={{ color: "#aaa", textDecoration: "none", fontSize: "13px" }}
                    >
                      {link}
                    </NavLink>
                  ))}
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>

          <Grid container spacing={4} sx={{ mb: 4, alignItems: "center" }}>
            <Grid item xs={12} md={6}>
              <Typography variant="subtitle1" sx={{ fontWeight: "600", mb: 2, fontSize: "15px" }}>
                Contact
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                <Typography sx={{ color: "#aaa", fontSize: "13px", lineHeight: 1.6 }}>
                  964 Worthington Drive <br /> Dubai, UAE
                </Typography>
                <NavLink
                  to="mailto:dubairealty@mail.com"
                  style={{ color: "#aaa", textDecoration: "none", fontSize: "13px", width: "fit-content" }}
                  onMouseEnter={(e) => (e.target.style.color = "#F9C942")}
                  onMouseLeave={(e) => (e.target.style.color = "#aaa")}
                >
                  dubairealty@mail.com
                </NavLink>
              </Box>
            </Grid>

            <Grid item xs={12} md={6} sx={{ display: "flex", justifyContent: { xs: "flex-start", sm: "flex-end" } }}>
              <Button
                sx={{
                  bgcolor: "#F9C942",
                  color: "black",
                  fontWeight: "600",
                  textTransform: "none",
                  borderRadius: "2px",
                  py: 1.5,
                  px: 4,
                  width: { xs: "100%", sm: "fit-content" }, 
                  fontSize: "14px",
                  "&:hover": { bgcolor: "#e0b336" },
                }}
              >
                Book a consultation
              </Button>
            </Grid>
          </Grid>
        </Box>

        <Divider sx={{ borderColor: "#333333", my: 3 }} />

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column-reverse", sm: "row" },
            justifyContent: "space-between",
            alignItems: "center",
            gap: 2,
            pt: 1,
          }}
        >
          <Typography sx={{ color: "#666", fontSize: "13px" }}>
            Copyright © 2022 Dubai Realty
          </Typography>

          <Box sx={{ display: "flex", gap: 2.5 }}>
            <FacebookIcon sx={socialStyles} />
            <TwitterIcon sx={socialStyles} />
            <YouTubeIcon sx={socialStyles} />
            <InstagramIcon sx={socialStyles} />
            <LinkedInIcon sx={socialStyles} />
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
import React from "react";
import { Box, Typography, List, ListItem } from "@mui/material";

export default function Apartment5() {
  const bullets = [
    "Everything along the way, to and fro, fascinated her: every pebble, ant, stick, leaf, blade of grass, and crack in the sidewalk was something to be picked up, looked at, tasted, smelled, and shaken.",
    "Everything was interesting to her. She knew nothing. I knew everything. Been there, done that. She was in the moment, I was in the past. She was mindful. I was mindless.",
    "One touch of a red-hot stove is usually all we need to avoid potentially stressful situations of all kinds.",
    "The future. The same is true as we experience the emotional sensation of stress from our first instances of social rejection or ridicule.",
    "We quickly learn to fear, and thus automatically avoid, potentially stressful situations of all kinds, including the most common of all: making mistakes.",
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        color: "#e8e6e3",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 3,
        py: 10,
      }}
    >
      <Box sx={{ maxWidth: 576, width: "100%" }}>
        <Typography
          variant="h4"
          sx={{ fontWeight: 600, letterSpacing: "-0.02em", mb: 3 }}
        >
          Challenge
        </Typography>

        <Typography
          sx={{ fontSize: 15, lineHeight: 1.75, color: "#b3b0ac", mb: 6 }}
        >
          To and fro, fascinated her: every pebble, ant, stick, leaf, blade of
          grass, and crack in the sidewalk was something to be picked up,
          looked at, tasted, smelled, and shaken. Everything was interesting
          to her. She knew nothing. I knew everything. Been there, done that.
          She was in the moment. I was in the past. She was mindful. I was
          mindless.
        </Typography>

        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          Everything along the way
        </Typography>

        <Typography
          sx={{ fontSize: 15, lineHeight: 1.75, color: "#b3b0ac", mb: 5 }}
        >
          One touch of a red-hot stove is usually all we need to avoid this
          kind of discomfort in the future. The same is true as we experience
          the emotional sensation of stress from our first instances of
          social rejection or ridicule. We quickly learn to fear, and thus
          automatically avoid, potentially stressful situations of all kinds,
          including the most common of all: making mistakes.
        </Typography>

        <List sx={{ p: 0 }}>
          {bullets.map((item, i) => (
            <ListItem
              key={i}
              sx={{
                display: "flex",
                alignItems: "flex-start",
                gap: 1.5,
                px: 0,
                py: 0,
                mb: 2,
              }}
            >
              <Box component="span" sx={{ color: "#6b6864", mt: "2px" }}>
                •
              </Box>
              <Typography
                component="span"
                sx={{ fontSize: 15, lineHeight: 1.75, color: "#b3b0ac" }}
              >
                {item}
              </Typography>
            </ListItem>
          ))}
        </List>
      </Box>
    </Box>
  );
}
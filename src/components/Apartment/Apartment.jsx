import { Box } from '@mui/material'
import React from 'react'
import Apartment1 from './Apartment1'
import Apartment2 from './Apartment2'
import Apartment3 from './Apartment3'
import Apartment4 from './Apartment4'
import Apartment5 from './Apartment5'
import Apartment6 from './Apartment6'
import Apartment7 from './Apartment7'
import Apartment8 from './Apartment8'

export default function Apartment() {
  return (
    <Box>
      <Box sx={{
        maxWidth: "1400px",
        margin: "auto"
      }}>
        <Apartment1 />
        <Apartment2 />
        <Apartment3 />
        <Apartment4 />
        <Apartment5 />
      </Box>
      <Apartment6 />
      <Box sx={{
        maxWidth: "1400px",
        margin: "auto"
      }}>
        <Apartment7 />
        <Apartment8 />
      </Box>
    </Box>
  )
}

// Scrollbar.tsx
import React from 'react'

import type { BoxProps } from '@mui/material'
import { Box } from '@mui/material'

interface ScrollbarProps extends BoxProps {
  maxHeight?: number | string
}

const Scrollbar: React.FC<ScrollbarProps> = ({ children, maxHeight = '100%', ...props }) => {
  return (
    <Box
      {...props}
      sx={{
        maxHeight: maxHeight,
        overflowY: 'auto',
        '&::-webkit-scrollbar': {
          width: '4px', // Thin width for scrollbar
          height: '4px' // Thin height for horizontal scrollbar
        },
        '&::-webkit-scrollbar-track': {
          backgroundColor: '#f1f1f1' // Track color
        },
        '&::-webkit-scrollbar-thumb': {
          backgroundColor: '#888',
          borderRadius: '8px',
          minHeight: '24px' // Minimum height for thumb
        },
        '&::-webkit-scrollbar-thumb:hover': {
          backgroundColor: '#555' // Darker color on hover
        },
        ...props.sx
      }}
    >
      {children}
    </Box>
  )
}

export default Scrollbar

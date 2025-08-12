import React from 'react'

import type { ButtonProps } from '@mui/material'
import { Button, CircularProgress } from '@mui/material'

interface CustomLoadingButtonProps extends ButtonProps {
  loading?: boolean
}

const CustomLoadingButton: React.FC<CustomLoadingButtonProps> = ({
  loading = false,
  children,
  sx,
  disabled,
  ...rest
}) => {
  return (
    <Button
      disabled={loading || disabled}
      sx={{
        position: 'relative',
        ...sx
      }}
      {...rest}
    >
      {loading && (
        <CircularProgress
          size={22}
          color='inherit'
          sx={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            marginTop: '-11px',
            marginLeft: '-11px'
          }}
        />
      )}
      <span style={{ opacity: loading ? 0 : 1 }}>{children}</span>
    </Button>
  )
}

export default CustomLoadingButton

import { Button, type ButtonProps } from '@mui/material';
import React from 'react';

interface CustomButtonProps extends Omit<ButtonProps, 'color'> {
  color?: string;
}

function CustomButton({ children, variant = 'contained', color, sx, ...props }: CustomButtonProps) {
  return (
    <Button
      variant={variant}

      sx={{
        backgroundColor: color ? color : 'primary.main',
        color: 'white',
        '&:hover': {
          backgroundColor: color ? color : 'primary.dark',
        },
        ...sx,
      }}
      {...props}
    >
      {children}
    </Button>
  );
}

export default CustomButton;

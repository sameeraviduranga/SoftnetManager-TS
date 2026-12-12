import { Box, type BoxProps } from '@mui/material';
import React, { type ReactNode } from 'react';

interface BoxContainerProps extends BoxProps {
  children: ReactNode;
}

function BoxContainer({ children, ...props }: BoxContainerProps) {
  return <Box {...props}>{children}</Box>;
}

export default BoxContainer;

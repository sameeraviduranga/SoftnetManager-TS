import { Box, type BoxProps, type SxProps, type Theme } from '@mui/material';
import type { ReactNode } from 'react';

interface BoxHeaderProps extends BoxProps {
  children: ReactNode;
  sx?: SxProps<Theme>;
}
function BoxHeader({ children, sx, ...props }: BoxHeaderProps) {
  const defaultSx: SxProps<Theme> = {
    backgroundColor: 'whitesmoke',
    p: 2,
    display: 'flex',
    alignContent: 'center',
  };
  return (
    <Box sx={[defaultSx, ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]} {...props}>
      {children}
    </Box>
  );
}

export default BoxHeader;

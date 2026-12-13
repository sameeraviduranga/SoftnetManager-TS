import { Alert, Snackbar, Slide, type SnackbarProps, type AlertProps } from '@mui/material';
import type { SlideProps } from '@mui/material/Slide';
import React from 'react';

interface CustomSnackbarProps extends Omit<SnackbarProps, 'color' | 'variant'> {
  message?: React.ReactNode;
  severity?: AlertProps['severity'];
  color?: AlertProps['color'];
  variant?: AlertProps['variant'];
  icon?: AlertProps['icon'];
  vertical?: SnackbarProps['anchorOrigin'] extends infer T
    ? T extends { vertical: infer V }
      ? V
      : never
    : never;
  horizontal?: SnackbarProps['anchorOrigin'] extends infer T
    ? T extends { horizontal: infer H }
      ? H
      : never
    : never;
}

function SlideTransition(props: SlideProps) {
  return <Slide {...props} direction="down" />;
}

function CustomSnackbar({
  open,
  autoHideDuration,
  onClose,
  message,
  severity = 'success',
  color,
  variant = 'filled',
  icon,
  vertical = 'top',
  horizontal = 'center',
  sx,
  ...other
}: CustomSnackbarProps) {
  return (
    <React.Fragment>
      <Snackbar
        open={open}
        autoHideDuration={autoHideDuration}
        onClose={onClose}
        anchorOrigin={{
          vertical,
          horizontal,
        }}
        sx={{
          position: 'relative',
          top: 16,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'max-content',
          maxWidth: '90%',
          zIndex: 1500,
          ...sx,
        }}
        {...other}
        slots={{
          transition: SlideTransition,
        }}
        slotProps={{
          transition: {
            timeout: { enter: 500, exit: 300 },
          },
        }}
      >
        <Alert
          icon={icon}
          onClose={onClose as AlertProps['onClose']}
          severity={severity}
          color={color}
          variant={variant}
          sx={{
            width: '100%',
            borderRadius: 2,
          }}
          elevation={6}
        >
          {message}
        </Alert>
      </Snackbar>
    </React.Fragment>
  );
}

export default CustomSnackbar;

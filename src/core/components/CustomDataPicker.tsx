import React, { type ReactNode, type Ref } from 'react';
import { Dayjs } from 'dayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker, type DatePickerProps } from '@mui/x-date-pickers/DatePicker';
import type { SxProps } from '@mui/material';
import type { Theme } from '@emotion/react';
export type CustomDataPickerProps = Omit<
  DatePickerProps,
  'value' | 'onChange' | 'ref' | 'slotProps' | 'sx'
> & {
  value?: Dayjs | null;
  lable?: string;
  name?: string;
  error?: boolean;
  helperText?: ReactNode;
  ref?: Ref<HTMLInputElement>;
  onChange: (value: Dayjs | null) => void;
  onBlur?: () => void;
  slotProps?: DatePickerProps['slotProps'];
  sx?: SxProps<Theme>;
};
const defaultSx: SxProps<Theme> = {
  '& .MuiOutlinedInput-root': {
    borderRadius: '8px',

    '& fieldset': {
      borderColor: '#E2E8F0',
      borderWidth: '1px',
      transition: 'all 0.2s ease-in-out',
    },

    '&hover fieldset': {
      borderColor: 'grey.600',
      borderWidth: '1px',
    },

    '&.Mui-focused fieldset': {
      borderColor: 'primary.main',
      borderWidth: '1.5px',
    },
  },

  '& .MuiOutlinedInput-input': {
    fontSize: '0.875rem',
    color: '#1E293B',
    fontFamily: "'Inter', sans-serif",
    fontWeight: 400,
    padding: '10px 14px',
  },

  '& .MuiInputLabel-root': {
    fontSize: '0.875rem',
    color: '#6B7280',
    fontFamily: "'Inter', sans-serif",
  },

  '& .MuiInputLabel-root.Mui-focused': {
    color: 'primary.main',
    fontWeight: 600,
  },
};
function CustomDataPicker({
  value,
  label,
  name,
  error = false,
  helperText = '',
  ref,
  onChange,
  onBlur,
  slotProps,
  sx,
  ...others
}: CustomDataPickerProps) {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DatePicker
        label={label}
        value={value ?? null}
        name={name}
        onChange={onChange}
        {...others}
        slotProps={{
          ...slotProps,
          textField: {
            fullWidth: true,
            size: 'small',
            name,
            inputRef: ref,
            onBlur,
            error, // දෝෂයක් ඇත්නම් true ලෙස ලබා දීමට
            helperText,
            ...(typeof slotProps?.textField === 'object' ? slotProps.textField : {}), // පෙන්විය යුතු පණිවිඩය ලබා දීමට
          },
        }}
        sx={[defaultSx, ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]}
      />
    </LocalizationProvider>
  );
}

export default CustomDataPicker;

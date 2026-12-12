import {
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  type FormControlProps,
  type SelectChangeEvent,
} from '@mui/material';
import React, { type ReactNode } from 'react';
import type { SxProps, Theme } from '@mui/material/styles';
interface SelectItem {
  Id: number | string;
  Name: string;
}
interface CustomSelectProps extends Omit<
  FormControlProps,
  'children' | 'sx' | 'error' | 'disabled' | 'size' | 'fullWidth' | 'onChange'
> {
  items?: SelectItem[];
  name?: string;
  label?: string;
  value?: string | number | null;
  onChange?: (event: SelectChangeEvent<string | number>) => void;
  disabled?: boolean;
  error?: boolean;
  helperText?: ReactNode;
  valueKey?: keyof SelectItem;
  labelKey?: keyof SelectItem;
  sx?: SxProps<Theme>;
}
function CustomSelect({
  items = [],
  name,
  label,
  value,
  onChange,
  disabled = false,
  error = false,
  helperText,
  valueKey = 'Id',
  labelKey = 'Name',
  sx,
  ...props
}: CustomSelectProps) {
  const labelId = name ? `${name}-label` : undefined;
  const defaultSx: SxProps<Theme> = {
    '& .MuiOutlinedInput-root': {
      height: '40px',
      borderRadius: '8px',

      '& fieldset': {
        borderColor: '#E2E8F0',
        borderWidth: '1px',
        transition: 'all 0.2s ease-in-out',
      },

      '&:hover fieldset': {
        borderColor: 'grey.600',
        borderWidth: '1px',
      },

      '&.Mui-focused fieldset': {
        borderColor: 'primary.main',
        borderWidth: '1.5px',
      },
    },

    '& .MuiSelect-select': {
      fontSize: '0.875rem',
      color: '#1E293B',
      fontFamily: "'Inter', sans-serif",
      fontWeight: 400,
      padding: '10px 14px',
      minHeight: 'unset !important',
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

  return (
    <FormControl
      fullWidth
      error={error}
      disabled={disabled}
      size="small"
      {...props}

      sx={[defaultSx, ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]}
    >
      {label && <InputLabel id={labelId}>{label}</InputLabel>}
      <Select labelId={labelId} name={name} value={value ?? ''} label={label} onChange={onChange}>
        {items.map((item) => {
          return (
            <MenuItem key={item[valueKey]} value={item[valueKey]}>
              {item[labelKey]}
            </MenuItem>
          );
        })}
      </Select>
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
}

export default CustomSelect;

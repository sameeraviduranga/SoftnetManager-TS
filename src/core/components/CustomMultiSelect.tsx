import type { Theme } from '@emotion/react';
import {
  Box,
  Chip,
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  type FormControlProps,
  type SelectChangeEvent,
  type SxProps,
} from '@mui/material';
import React, { type FocusEventHandler, type ReactNode } from 'react';

interface SelectItem {
  Id: number | string;
  Name: string;
}

type SelectValue = string | number;

interface CustomMultiSelectProps extends Omit<
  FormControlProps,
  'children' | 'sx' | 'error' | 'disabled' | 'size' | 'fullWidth' | 'onChange' | 'onBlur'
> {
  items?: SelectItem[];
  name?: string;
  value?: SelectValue[] | null;
  label?: string;
  onChange?: (event: SelectChangeEvent<SelectValue[]>) => void;
  onBlur?: FocusEventHandler<HTMLDivElement | HTMLTextAreaElement>;
  disabled?: boolean;
  error?: boolean;
  helperText?: ReactNode;
  valueKey?: keyof SelectItem;
  labelkey?: keyof SelectItem;
  sx?: SxProps<Theme>;
}

function CustomMultiSelect({
  items = [],
  name,
  value,
  label,
  onChange,
  onBlur,
  disabled = false,
  error = false,
  helperText = null,
  valueKey = 'Id',
  labelkey = 'Name',
  sx,
  ...props
}: CustomMultiSelectProps) {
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
      sx={[defaultSx, ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]}
      {...props}
    >
      {label && <InputLabel id={labelId}>{label}</InputLabel>}
      <Select<SelectValue[]>
        multiple
        labelId={labelId}
        name={name}
        label={label}
        value={value ?? []}
        onChange={onChange}
        onBlur={onBlur}
        renderValue={(selected) => (
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
            {selected.map((selectedValue) => {
              const item = items.find((i) => i[valueKey] === selectedValue);
              return item ? (
                <Chip key={selectedValue} label={item[labelkey]} color="success" />
              ) : null;
            })}
          </Box>
        )}
      >
        {items.map((item) => {
          return (
            <MenuItem key={item[valueKey]} value={item[valueKey]}>
              {item[labelkey]}
            </MenuItem>
          );
        })}
      </Select>
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
}

export default CustomMultiSelect;

import type { Theme } from '@emotion/react';
import type { SxProps } from '@mui/material';
import type React from 'react';

export interface CustomTableColumns<T> {
  id: string;
  label: string;
  width?: number;
  minWidth?: number;
  align?: 'left' | 'right' | 'center' | 'inherit' | 'justify';
  render: (row: T, rowIndex: number) => React.ReactNode;
}
export type rowsPerPageOptionsProp = number | { value: number; label: string };
export interface CustomTableProps<T> {
  tableName: string;
  rows: T[];
  getRowKey: (row: T, index: number) => string | number;
  columns: CustomTableColumns<T>[];
  rowsPerPageOptions?: rowsPerPageOptionsProp[];
  headerColor?: string;
  tableRef?: React.RefObject<HTMLDivElement | null>;
  sx?: SxProps<Theme>;
  emptyMessage?: string;
}

export interface StyledTableCellProps {
  headerColor?: string;
}

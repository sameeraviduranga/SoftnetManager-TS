import {
  Box,
  colors,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  tableCellClasses,
  TableContainer,
  TableFooter,
  TableHead,
  TablePagination,
  TableRow,
} from '@mui/material';

import { styled, useTheme } from '@mui/material/styles';
import * as React from 'react';
import { FirstPage, KeyboardArrowLeft, KeyboardArrowRight, LastPage } from '@mui/icons-material';
import type {
  CustomTableProps,
  rowsPerPageOptionsProp,
  StyledTableCellProps,
} from '../types/table.types';

interface TablePaginationActionsProps {
  count: number;
  rowsPerPage: number;
  page: number;
  onPageChange: (event: React.MouseEvent<HTMLButtonElement> | null, newPage: number) => void;
}

const StyledTableCell = styled(TableCell, {
  shouldForwardProp: (prop) => prop !== 'headerColor',
})<StyledTableCellProps>(({ theme, headerColor }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: headerColor || theme.palette.common.black,
    color: theme.palette.common.white,
    whiteSpace: 'nowrap',
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
    //whiteSpace: 'nowrap',
    overflowWrap: 'anywhere',
    paddingTop: '8px', // උස එකම මට්ටමේ තබා ගැනීමට Padding පාලනය කරයි
    paddingBottom: '8px',
    height: '53px', // සියලුම පේළි සඳහා ස්ථිර උසක් ලබා දේ
    boxSizing: 'border-box',
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(odd)': {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}));

const TablePaginationActions = (props: TablePaginationActionsProps) => {
  const { count, rowsPerPage, page, onPageChange } = props;
  const theme = useTheme();

  const handleFirstPageButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onPageChange(event, 0);
  };
  const handleBackButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onPageChange(event, page - 1);
  };
  const handleNextPageButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onPageChange(event, page + 1);
  };
  const handleLastPageButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onPageChange(event, Math.ceil(count / rowsPerPage) - 1);
  };

  return (
    <Box sx={{ flexShrink: 0, ml: 2.5 }}>
      <IconButton
        onClick={handleFirstPageButtonClick}
        disabled={page === 0}
        aria-label="first page"
      >
        {theme.direction == 'rtl' ? <LastPage /> : <FirstPage />}
      </IconButton>
      <IconButton onClick={handleBackButtonClick} disabled={page === 0} aria-label="previous page">
        {theme.direction == 'rtl' ? <KeyboardArrowRight /> : <KeyboardArrowLeft />}
      </IconButton>
      <IconButton
        onClick={handleNextPageButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
        aria-label="next page"
      >
        {theme.direction == 'rtl' ? <KeyboardArrowLeft /> : <KeyboardArrowRight />}
      </IconButton>
      <IconButton
        onClick={handleLastPageButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
        aria-label="last page"
      >
        {theme.direction == 'rtl' ? <FirstPage /> : <LastPage />}
      </IconButton>
    </Box>
  );
};

function CustomTable<T>({
  rows,
  columns,
  getRowKey,
  rowsPerPageOptions = [10, 25, 50],
  headerColor,
  tableRef,
  sx,
  emptyMessage = 'No records found.',
}: CustomTableProps<T>) {
  const [page, setPage] = React.useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(() =>
    initializeRowsPerPageOption(rowsPerPageOptions),
  );

  // const emptyRows =
  //     page > 0 ? Math.max(0, (1 + page) * rowsPerPage - data.length) : 0;

  const handlePageChange = (
    _event: React.MouseEvent<HTMLButtonElement> | null,
    newPage: number,
  ) => {
    setPage(newPage);
  };

  const handleRowsPageChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const visibleRows =
    rowsPerPage > 0 ? rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage) : rows;

  const emptyRows = rowsPerPage > 0 ? Math.max(0, rowsPerPage - visibleRows.length) : 0;

  //const profileImage = getImageUrl("uploads/profileImages", Profile.UserProfile.ProfileImageUrl, "cff2e6ab-3478-4932-8c39-98bd73182eda_b1.jpg");
  return (
    <TableContainer
      ref={tableRef}
      sx={{
        height: '100%',
        minHeight: '100%',
        width: '100%',
        maxWidth: '100%',
        minWidth: 0,
        overflow: 'auto',
        ...sx,
      }}
      component={Paper}
    >
      <Table
        stickyHeader
        sx={{
          width: '100%',
          height: '100%',
          tableLayout: 'auto',
        }}
      >
        <TableHead sx={{ bgcolor: colors.amber }}>
          <TableRow>
            {columns.map((column) => {
              const width = column.width ?? 160;
              const minWidth = column.minWidth ?? width;
              return (
                <StyledTableCell
                  key={column.id}
                  headerColor={headerColor}
                  style={{ width: width, minWidth: minWidth }}
                  align={column.align ?? 'left'}
                >
                  {column.label.toUpperCase()}
                </StyledTableCell>
              );
            })}
          </TableRow>
        </TableHead>
        <TableBody>
          {visibleRows.length === 0 ? (
            <StyledTableRow>
              <StyledTableCell colSpan={columns.length} align="center">
                {emptyMessage}
              </StyledTableCell>
            </StyledTableRow>
          ) : (
            visibleRows.map((row, index) => {
              const globlalIndex = page * rowsPerPage + index;
              return (
                <StyledTableRow key={getRowKey(row, globlalIndex)}>
                  {columns.map((column) => (
                    <StyledTableCell key={column.id} align={column.align ?? 'left'}>
                      {column.render(row, globlalIndex)}
                    </StyledTableCell>
                  ))}
                </StyledTableRow>
              );
            })
          )}
          {emptyRows > 0 && visibleRows.length > 0 && (
            <StyledTableRow style={{ height: 53 * emptyRows }}>
              <StyledTableCell colSpan={columns.length}></StyledTableCell>
            </StyledTableRow>
          )}
        </TableBody>
        <TableFooter>
          <StyledTableRow>
            <TablePagination
              sx={{
                position: 'sticky',
                bottom: 0,
                backgroundColor: 'background.paper',
                zIndex: 2,
              }}

              rowsPerPageOptions={rowsPerPageOptions}
              count={rows.length}
              rowsPerPage={rowsPerPage}
              page={page}
              slotProps={{
                select: {
                  inputProps: {
                    'aria-label': 'rows per page',
                  },
                  native: true,
                },
              }}
              onPageChange={handlePageChange}
              onRowsPerPageChange={handleRowsPageChange}
              ActionsComponent={TablePaginationActions}
            />
          </StyledTableRow>
        </TableFooter>
      </Table>
    </TableContainer>
  );
}

export default CustomTable;
function initializeRowsPerPageOption(options: rowsPerPageOptionsProp[]) {
  const firstOption = options[0];
  if (typeof firstOption === 'number') {
    return firstOption;
  } else if (firstOption && typeof firstOption === 'object') {
    return firstOption.value;
  }
  return 10;
}

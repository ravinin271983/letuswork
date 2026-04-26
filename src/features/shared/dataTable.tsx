import {
  type ColumnDef,
  type SortingState,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useState } from "react";
import "./dataTable.css";
import InputBase from '@mui/material/InputBase';
import IconButton from '@mui/material/IconButton';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import { useTableFilters, type FilterConfig } from './useTableFilters';

interface DataTableProps<T> {
  data: T[];
  columns: ColumnDef<T>[];
  filters?: FilterConfig[];
}

const DataTable = <T,>({ data, columns, filters = [] }: DataTableProps<T>) => {
  const [sorting, setSorting] = useState<SortingState>([]);
  const {
    filteredData,
    searchQuery,
    setSearchQuery,
    filters: filterState,
    handleFilterChange,
    clearFilters,
    hasActiveFilters,
  } = useTableFilters(data, filters);

  const table = useReactTable({
    data: filteredData,
    columns,
    state: {
      sorting,
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div>
      <div className="data-filter">
        <InputBase
          sx={{ ml: 1, flex: 1, border: '1px solid #ccc', borderRadius: '4px' }}
          value={searchQuery ?? ""}
          placeholder="Search..."
          onChange={(e) => setSearchQuery(e.target.value)}
          inputProps={{ 'aria-label': 'search' }}
        />
        <IconButton type="button" sx={{ p: '10px' }} aria-label="search">
          <SearchIcon />
        </IconButton>

        {/* Dynamic Filters */}
        {filters.map(filter => (
          <Box key={filter.id} sx={{ minWidth: 150, ml: 1 }}>
            <FormControl fullWidth size="small">
              <InputLabel id={`${filter.id}-label`}>{filter.label}</InputLabel>
              <Select
                labelId={`${filter.id}-label`}
                id={filter.id}
                value={filterState[filter.id] as string || ''}
                label={filter.label}
                onChange={(e: SelectChangeEvent) => {
                  handleFilterChange(filter.id, e.target.value);
                }}
              >
                {filter.options?.map(option => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        ))}

        {/* Clear Filters Button */}
        {hasActiveFilters && (
          <IconButton
            onClick={clearFilters}
            sx={{ ml: 1 }}
            title="Clear all filters"
          >
            <ClearIcon />
          </IconButton>
        )}
      </div>
      <div className="data-table-container">
        <div className="data-table">
          <table>
            {/* Header */}
            <thead className="bg-gray-100">
              {table.getHeaderGroups().map(headerGroup => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map(header => (
                    <th
                      key={header.id}
                      onClick={header.column.getToggleSortingHandler()}
                      className="px-4 py-2 text-left text-sm font-semibold text-gray-700 cursor-pointer select-none"
                    >
                      <div className="flex items-left gap-2">
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}

                        {{
                          asc: "↑",
                          desc: "↓",
                        }[header.column.getIsSorted() as string] ?? null}
                      </div>
                    </th>
                  ))}
                </tr>
              ))}
            </thead>

            {/* Body */}
            <tbody>
              {table.getRowModel().rows.map(row => (
                <tr
                  key={row.id}
                  className="border-t hover:bg-gray-50 transition"
                >
                  {row.getVisibleCells().map(cell => (
                    <td key={cell.id} className="px-4 py-2 items-left text-sm text-gray-600 table-cell">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between mt-4">
          <button
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Prev
          </button>
          <span className="text-sm text-gray-600">
            Page {table.getState().pagination.pageIndex + 1} of{" "}
            {table.getPageCount()}
          </span>
          <button
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
export default DataTable;
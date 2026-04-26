# DataTable Filtering Refactoring Guide

## Overview

The DataTable component has been refactored to support configurable search and dropdown filtering. The new architecture separates concerns and makes filtering logic reusable across all views.

## Architecture

### 1. **`useTableFilters` Hook** 
**File:** `src/features/shared/useTableFilters.tsx`

Core filtering logic hook that handles:
- Global search across all data properties
- Column-specific filtering based on filter configuration
- Filter state management
- Combining multiple filters

**Usage:**
```typescript
const {
  filteredData,           // Filtered data array
  filters,                // Current filter values
  searchQuery,            // Current search text
  setSearchQuery,         // Update search
  handleFilterChange,     // Update specific filter
  clearFilters,           // Reset all filters
  clearFilter,            // Reset single filter
  hasActiveFilters,       // Boolean: any filter active
} = useTableFilters(data, filterConfigs);
```

### 2. **Filter Configuration Interface**
**File:** `src/features/shared/useTableFilters.tsx`

```typescript
interface FilterConfig {
  id: string;                    // Unique filter identifier
  label: string;                 // Display label
  key: string;                   // Data property to filter on
  type: 'search' | 'select' | 'multiselect';
  options?: Array<{              // For select/multiselect
    label: string;
    value: string | number;
  }>;
  placeholder?: string;
}
```

### 3. **Updated DataTable Component**
**File:** `src/features/shared/dataTable.tsx`

Now accepts optional `filters` prop:
```typescript
interface DataTableProps<T> {
  data: T[];
  columns: ColumnDef<T>[];
  filters?: FilterConfig[];  // NEW
}
```

**Features:**
- Dynamic filter UI rendering based on config
- Integrated search bar
- Clear filters button (only shows when active)
- Works with TanStack Table (React Query)

### 4. **Feature-Specific Filter Configs**

Each feature has a `utils/filterConfigs.ts` file that defines available filters:

#### Clients: `src/features/clients/utils/filterConfigs.ts`
- Status (active, inactive, blocked)
- Industry (dynamic from data)
- Country (dynamic from data)

#### Developers: `src/features/developers/utils/filterConfigs.ts`
- Status (active, review, inactive)
- Experience (dynamic from data)

#### Projects: `src/features/projects/utils/filterConfigs.ts`
- Status (active, completed, on hold)

## How to Use

### For View Components

**Before (ClientView.tsx):**
```typescript
<DataTable data={clients} columns={columns} />
```

**After (ClientView.tsx):**
```typescript
import { getClientFilterConfigs } from '../utils/filterConfigs';

const ClientView = () => {
  const {clients} = useClient();
  const filterConfigs = getClientFilterConfigs(clients);

  return (
    <DataTable 
      data={clients} 
      columns={columns} 
      filters={filterConfigs}  // Pass filter config
    />
  );
}
```

## Adding Filters to a New View

### Step 1: Create Filter Config File
Create `src/features/yourfeature/utils/filterConfigs.ts`:

```typescript
import { FilterConfig } from '../../shared/useTableFilters';
import { YourEntity } from './yourStore';

export const getYourEntityFilterConfigs = (data: YourEntity[]): FilterConfig[] => {
  return [
    {
      id: 'status-filter',
      label: 'Status',
      key: 'status',
      type: 'select',
      options: [
        { label: 'Active', value: 'active' },
        { label: 'Inactive', value: 'inactive' },
      ],
    },
    // Add more filters...
  ];
};
```

### Step 2: Use in View Component
```typescript
import { getYourEntityFilterConfigs } from '../utils/filterConfigs';

const YourView = () => {
  const {data} = useYourStore();
  const filterConfigs = getYourEntityFilterConfigs(data);

  return (
    <DataTable 
      data={data} 
      columns={columns} 
      filters={filterConfigs}
    />
  );
}
```

## Extending with Advanced Filters

### Option 1: Dynamic Options from API
```typescript
export const getClientFilterConfigs = async (clients: Client[]): FilterConfig[] => {
  // Could also fetch from API
  const industries = await fetchIndustries();
  
  return [
    {
      id: 'industry-filter',
      label: 'Industry',
      key: 'industry',
      type: 'select',
      options: industries.map(ind => ({ label: ind, value: ind })),
    },
  ];
};
```

### Option 2: Range Filters (Custom Implementation)
To add price range, date range, etc., extend the `FilterConfig` interface:

```typescript
interface FilterConfig {
  // ... existing properties ...
  type: 'search' | 'select' | 'multiselect' | 'range' | 'date';
  min?: number;
  max?: number;
}
```

Then update `useTableFilters` to handle range logic:
```typescript
if (config.type === 'range') {
  const [min, max] = filterValue as [number, number];
  return itemValue >= min && itemValue <= max;
}
```

### Option 3: Custom Filter Functions
```typescript
interface FilterConfig {
  customFilterFn?: (itemValue: any, filterValue: any) => boolean;
}
```

Update `useTableFilters`:
```typescript
if (config.customFilterFn) {
  return config.customFilterFn(itemValue, filterValue);
}
```

## Performance Considerations

1. **Filtered Data Memoization**: `useTableFilters` uses `useMemo` to prevent unnecessary recalculations
2. **Data Loading**: Generate filter configs after data loads to ensure options are accurate
3. **Large Datasets**: For 10k+ rows, consider server-side filtering

## Testing Filter Functionality

Test the search and filters work by:
1. Typing in the search box - should filter all columns
2. Selecting a dropdown filter - should show only matching rows
3. Combining multiple filters - should apply AND logic
4. Clicking clear button - should reset all filters

## Backward Compatibility

The `filters` prop is optional. Existing DataTable usage without filters will continue to work:

```typescript
// Still works - no filters shown
<DataTable data={data} columns={columns} />

// New - with filters
<DataTable data={data} columns={columns} filters={filterConfigs} />
```

## Files Changed

- ✅ `src/features/shared/dataTable.tsx` - Updated UI & props
- ✅ `src/features/shared/useTableFilters.tsx` - New hook
- ✅ `src/features/clients/utils/filterConfigs.ts` - New file
- ✅ `src/features/developers/utils/filterConfigs.ts` - New file
- ✅ `src/features/projects/utils/filterConfigs.ts` - New file
- ✅ `src/features/clients/components/clientView.tsx` - Updated
- ✅ `src/features/developers/components/developerView.tsx` - Updated
- ✅ `src/features/projects/components/projectView.tsx` - Updated

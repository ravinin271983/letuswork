# DataTable Filtering Refactoring - Quick Reference

## What Was Changed

### Problem
- DataTable had hardcoded dropdown filters (Ten, Twenty, Thirty)
- No way to define custom filters per feature
- Search and filter logic was mixed with UI rendering
- Difficult to extend or reuse

### Solution
- Created `useTableFilters` hook for filtering logic
- Made filter configuration declarative via `FilterConfig` interface
- Updated DataTable to accept configurable filters
- Created feature-specific filter configuration files

---

## File Structure

```
src/features/
├── shared/
│   ├── dataTable.tsx              (Updated - now accepts filters prop)
│   └── useTableFilters.tsx        (NEW - filtering logic)
├── clients/
│   ├── utils/
│   │   └── filterConfigs.ts       (NEW - client filter definitions)
│   └── components/
│       └── clientView.tsx         (Updated - uses filterConfigs)
├── developers/
│   ├── utils/
│   │   └── filterConfigs.ts       (NEW - developer filter definitions)
│   └── components/
│       └── developerView.tsx      (Updated - uses filterConfigs)
└── projects/
    ├── utils/
    │   └── filterConfigs.ts       (NEW - project filter definitions)
    └── components/
        └── projectView.tsx        (Updated - uses filterConfigs)
```

---

## Usage Pattern

### 1️⃣ Define Filters (Feature-Specific)
```typescript
// src/features/clients/utils/filterConfigs.ts
export const getClientFilterConfigs = (clients: Client[]): FilterConfig[] => [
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
];
```

### 2️⃣ Use in View Component
```typescript
// src/features/clients/components/clientView.tsx
const ClientView = () => {
  const { clients } = useClient();
  const filterConfigs = getClientFilterConfigs(clients);
  
  return (
    <DataTable 
      data={clients} 
      columns={columns} 
      filters={filterConfigs}  // Pass filters here
    />
  );
};
```

### 3️⃣ DataTable Renders Filters Automatically
The DataTable component now:
- ✅ Renders search box
- ✅ Renders each filter dropdown dynamically
- ✅ Shows "Clear" button when filters active
- ✅ Applies search + dropdown filters to data
- ✅ Works with sorting

---

## Filter Config Options

```typescript
interface FilterConfig {
  id: string;                        // Unique ID for the filter
  label: string;                     // Display label in UI
  key: string;                       // Property key in data object
  type: 'select' | 'search';         // Filter type
  options?: Array<{                  // For select filters
    label: string;
    value: string | number;
  }>;
  placeholder?: string;              // Optional placeholder text
}
```

---

## How Filtering Works

### Flow Diagram
```
Data → useTableFilters Hook
         ↓
    Search Query + Dropdown Filters
         ↓
    Filtered Data
         ↓
    DataTable renders
```

### Example: Filtering Clients
```
Original Data: [Client1(active), Client2(inactive), Client3(active)]

User Input:
- Search: "John"
- Status: "active"

Process:
1. Search filter: Keep items with "john" in any field
   Result: [Client1, Client3]

2. Status filter: Keep items with status="active"
   Result: [Client1, Client3]

Final Output: [Client1, Client3]
```

---

## Key Features

| Feature | Before | After |
|---------|--------|-------|
| **Hardcoded Options** | ❌ Yes (Ten, Twenty, Thirty) | ✅ No (configurable) |
| **Dynamic Options** | ❌ No | ✅ Yes (from data) |
| **Search + Filter Combo** | ❌ One or other | ✅ Both together |
| **Reusable Config** | ❌ No | ✅ Yes per feature |
| **Easy to Extend** | ❌ Hard | ✅ Easy |
| **Clear Filters Button** | ❌ No | ✅ Yes |

---

## Testing the Refactoring

Try these actions in the UI:

1. **Search**: Type in search box → should filter all columns
2. **Filter Dropdown**: Select a status → should show only matching rows
3. **Combine**: Use search + dropdown → should apply both
4. **Clear**: Click X button → should reset all filters
5. **Multiple Filters**: Use multiple dropdowns → should apply AND logic

---

## Extending - Add New Filter to Existing Feature

Example: Add "Company Size" filter to Clients

**Step 1:** Update `clientStore.ts` to have `companySize` in the `Client` interface (already done ✅)

**Step 2:** Add to `filterConfigs.ts`:
```typescript
export const getClientFilterConfigs = (clients: Client[]): FilterConfig[] => [
  // ... existing filters ...
  {
    id: 'size-filter',
    label: 'Company Size',
    key: 'companySize',
    type: 'select',
    options: [
      { label: '1-10', value: '1-10' },
      { label: '11-50', value: '11-50' },
      { label: '51-200', value: '51-200' },
      { label: '200+', value: '200+' },
    ],
  },
];
```

That's it! The dropdown will automatically appear in the table. ✅

---

## Backward Compatibility

Old code still works:
```typescript
// Without filters - no dropdown UI shown
<DataTable data={data} columns={columns} />

// With filters - full filtering UI
<DataTable data={data} columns={columns} filters={filterConfigs} />
```

---

## Next Steps (Optional Enhancements)

- [ ] Add date range filters
- [ ] Add multi-select filters
- [ ] Add custom filter functions
- [ ] Persist filter state to URL params
- [ ] Server-side filtering for large datasets
- [ ] Filter presets/saved searches

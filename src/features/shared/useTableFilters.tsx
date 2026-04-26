import { useState, useMemo } from 'react';

export interface FilterConfig {
  id: string;
  label: string;
  key: string; // data property to filter on
  type: 'search' | 'select' | 'multiselect';
  options?: Array<{ label: string; value: string | number }>;
  placeholder?: string;
}

export interface FilterState {
  [filterId: string]: string | string[];
}

export const useTableFilters = (
  data: any[],
  filterConfigs: FilterConfig[]
) => {
  const [filters, setFilters] = useState<FilterState>({});
  const [searchQuery, setSearchQuery] = useState('');

  // Apply all filters to data
  const filteredData = useMemo(() => {
    let result = [...data];

    // Apply search query (global filter)
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(item =>
        JSON.stringify(item).toLowerCase().includes(query)
      );
    }

    // Apply specific filters
    filterConfigs.forEach(config => {
      if (!filters[config.id] || (Array.isArray(filters[config.id]) && filters[config.id].length === 0)) {
        return;
      }

      const filterValue = filters[config.id];

      result = result.filter(item => {
        const itemValue = item[config.key];

        if (config.type === 'select') {
          return itemValue === filterValue;
        } else if (config.type === 'multiselect') {
          return Array.isArray(filterValue)
            ? filterValue.includes(itemValue)
            : itemValue === filterValue;
        }

        return true;
      });
    });

    return result;
  }, [data, filters, searchQuery, filterConfigs]);

  const handleFilterChange = (filterId: string, value: string | string[]) => {
    setFilters(prev => ({
      ...prev,
      [filterId]: value,
    }));
  };

  const clearFilters = () => {
    setFilters({});
    setSearchQuery('');
  };

  const clearFilter = (filterId: string) => {
    setFilters(prev => {
      const newFilters = { ...prev };
      delete newFilters[filterId];
      return newFilters;
    });
  };

  return {
    filteredData,
    filters,
    searchQuery,
    setSearchQuery,
    handleFilterChange,
    clearFilters,
    clearFilter,
    hasActiveFilters: searchQuery.trim() !== '' || Object.values(filters).some(v => v !== '' && v.length !== 0),
  };
};

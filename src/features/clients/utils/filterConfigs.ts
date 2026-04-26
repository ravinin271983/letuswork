import { FilterConfig } from '../../shared/useTableFilters';
import { Client } from './clientStore';

/**
 * Extract unique values from an array of objects for a specific property
 */
const extractUniqueValues = (
  data: Client[],
  key: keyof Client
): Array<{ label: string; value: string | number }> => {
  const uniqueValues = new Set<string | number>();
  data.forEach(item => {
    const value = item[key];
    if (value !== null && value !== undefined) {
      uniqueValues.add(value as string | number);
    }
  });

  return Array.from(uniqueValues)
    .sort()
    .map(value => ({
      label: String(value),
      value: value,
    }));
};

/**
 * Generate filter configurations for Client table
 * Pass the clients data to dynamically extract filter options
 */
export const getClientFilterConfigs = (clients: Client[]): FilterConfig[] => {
  return [
    {
      id: 'status-filter',
      label: 'Status',
      key: 'status',
      type: 'select',
      options: [
        { label: 'Active', value: 'active' },
        { label: 'Inactive', value: 'inactive' },
        { label: 'Blocked', value: 'blocked' },
      ],
      placeholder: 'All Status',
    },
    {
      id: 'industry-filter',
      label: 'Industry',
      key: 'industry',
      type: 'select',
      options: extractUniqueValues(clients, 'industry'),
      placeholder: 'All Industries',
    },
    {
      id: 'country-filter',
      label: 'Country',
      key: 'country',
      type: 'select',
      options: extractUniqueValues(clients, 'country'),
      placeholder: 'All Countries',
    },
  ];
};

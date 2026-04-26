import { FilterConfig } from '../../shared/useTableFilters';
import { Project } from './projectStore';

/**
 * Extract unique values from an array of objects for a specific property
 */
const extractUniqueValues = (
  data: Project[],
  key: keyof Project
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
 * Generate filter configurations for Project table
 * Pass the projects data to dynamically extract filter options
 */
export const getProjectFilterConfigs = (projects: Project[]): FilterConfig[] => {
  return [
    {
      id: 'status-filter',
      label: 'Status',
      key: 'status',
      type: 'select',
      options: [
        { label: 'Active', value: 'active' },
        { label: 'Completed', value: 'completed' },
        { label: 'On Hold', value: 'on hold' },
      ],
      placeholder: 'All Status',
    },
  ];
};

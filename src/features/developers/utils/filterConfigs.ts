import { FilterConfig } from '../../shared/useTableFilters';
import { Developer } from './developerStore';

/**
 * Extract unique values from an array of objects for a specific property
 */
const extractUniqueValues = (
  data: Developer[],
  key: keyof Developer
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
 * Generate filter configurations for Developer table
 * Pass the developers data to dynamically extract filter options
 */
export const getDeveloperFilterConfigs = (developers: Developer[]): FilterConfig[] => {
  return [
    {
      id: 'status-filter',
      label: 'Status',
      key: 'status',
      type: 'select',
      options: [
        { label: 'Active', value: 'active' },
        { label: 'Review', value: 'review' },
        { label: 'Inactive', value: 'inactive' },
      ],
      placeholder: 'All Status',
    },
    {
      id: 'experience-filter',
      label: 'Experience',
      key: 'experience',
      type: 'select',
      options: extractUniqueValues(developers, 'experience'),
      placeholder: 'All Experience Levels',
    },
  ];
};

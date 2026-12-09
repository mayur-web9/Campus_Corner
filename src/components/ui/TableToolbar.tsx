import { ReactNode } from 'react';
import SearchBar from './SearchBar';

interface FilterOption<T extends string> {
  value: T;
  label: string;
}

interface TableToolbarProps<T extends string> {
  search: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  filters?: FilterOption<T>[];
  activeFilter?: T;
  onFilterChange?: (value: T) => void;
  children?: ReactNode;
}

export default function TableToolbar<T extends string>({
  search,
  onSearchChange,
  searchPlaceholder,
  filters,
  activeFilter,
  onFilterChange,
  children,
}: TableToolbarProps<T>) {
  return (
    <div className="card p-3.5 sm:p-4 md:p-5 flex flex-col sm:flex-row gap-2.5 sm:gap-3">
      <SearchBar value={search} onChange={onSearchChange} placeholder={searchPlaceholder} className="flex-1 w-full" />
      {filters && filters.length > 0 && (
        <div className="flex gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0 flex-nowrap sm:flex-wrap items-center">
          {filters.map(f => (
            <button
              key={f.value}
              onClick={() => onFilterChange?.(f.value)}
              aria-pressed={activeFilter === f.value}
              className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-medium capitalize whitespace-nowrap transition-all duration-200 ${
                activeFilter === f.value
                  ? 'bg-red-600 text-white shadow-sm shadow-red-600/20'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}
      {children}
    </div>
  );
}

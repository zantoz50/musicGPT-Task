import { useState, useMemo } from "react";

export function usePaginatedGenerations<T>(items: T[], itemsPerPage: number = 4) {
  const [currentPage, setCurrentPage] = useState(0);

  // Calculate total pages
  const totalPages = Math.ceil(items.length / itemsPerPage);

  // Calculate start and end indices for current page
  const startIndex = currentPage * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  // Get visible items for current page
  const visibleItems = useMemo(
    () => items.slice(startIndex, endIndex),
    [items, startIndex, endIndex]
  );

  // Check if there are more pages
  const hasNext = currentPage < totalPages - 1;
  const hasPrevious = currentPage > 0;

  // Navigate to next page
  const nextPage = () => {
    if (hasNext) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  // Navigate to previous page
  const previousPage = () => {
    if (hasPrevious) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  

  return {
    visibleItems,
    currentPage,
    totalPages,
    hasNext,
    hasPrevious,
    nextPage,
    previousPage,
  };
}

import React, { useState, useMemo, useCallback } from 'react';
import styles from '../styles/DataTable.module.css';

export interface Column<T> {
  key: keyof T | string;
  title: string;
  render?: (value: any, record: T, index: number) => React.ReactNode;
  sortable?: boolean;
  width?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  emptyText?: string;
  pagination?: {
    pageSize: number;
    showSizeChanger?: boolean;
    showTotal?: boolean;
  };
  rowKey?: keyof T | ((record: T) => string | number);
  onRowClick?: (record: T, index: number) => void;
  className?: string;
  size?: 'small' | 'medium' | 'large';
  striped?: boolean;
  hoverable?: boolean;
}

export function DataTable<T extends Record<string, any>>({
  data,
  columns,
  loading = false,
  emptyText = 'Nenhum dado encontrado',
  pagination,
  rowKey = 'id',
  onRowClick,
  className = '',
  size = 'medium',
  striped = true,
  hoverable = true,
}: DataTableProps<T>) {
  const [sortConfig, setSortConfig] = useState<{
    key: string;
    direction: 'asc' | 'desc';
  } | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(pagination?.pageSize || 10);

  // Get row key
  const getRowKey = useCallback((record: T, index: number): string | number => {
    if (typeof rowKey === 'function') {
      return rowKey(record);
    }
    return record[rowKey] || index;
  }, [rowKey]);

  // Sort data
  const sortedData = useMemo(() => {
    if (!sortConfig) return data;

    return [...data].sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];

      if (aValue === bValue) return 0;

      const comparison = aValue < bValue ? -1 : 1;
      return sortConfig.direction === 'desc' ? comparison * -1 : comparison;
    });
  }, [data, sortConfig]);

  // Paginate data
  const paginatedData = useMemo(() => {
    if (!pagination) return sortedData;

    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return sortedData.slice(startIndex, endIndex);
  }, [sortedData, currentPage, pageSize, pagination]);

  // Handle sort
  const handleSort = useCallback((columnKey: string) => {
    setSortConfig(prevConfig => {
      if (prevConfig?.key === columnKey) {
        if (prevConfig.direction === 'asc') {
          return { key: columnKey, direction: 'desc' };
        } else {
          return null; // Remove sort
        }
      }
      return { key: columnKey, direction: 'asc' };
    });
  }, []);

  // Handle page change
  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
  }, []);

  // Handle page size change
  const handlePageSizeChange = useCallback((newPageSize: number) => {
    setPageSize(newPageSize);
    setCurrentPage(1);
  }, []);

  // Calculate pagination info
  const totalItems = data.length;
  const totalPages = pagination ? Math.ceil(totalItems / pageSize) : 1;
  const startItem = pagination ? (currentPage - 1) * pageSize + 1 : 1;
  const endItem = pagination ? Math.min(currentPage * pageSize, totalItems) : totalItems;

  // Render cell content
  const renderCell = useCallback((column: Column<T>, record: T, index: number) => {
    if (column.render) {
      return column.render(record[column.key as keyof T], record, index);
    }
    return record[column.key as keyof T];
  }, []);

  // Generate page numbers for pagination
  const getPageNumbers = useCallback(() => {
    const pages: (number | string)[] = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);
      
      if (currentPage > 3) {
        pages.push('...');
      }
      
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      
      if (currentPage < totalPages - 2) {
        pages.push('...');
      }
      
      pages.push(totalPages);
    }
    
    return pages;
  }, [currentPage, totalPages]);

  if (loading) {
    return (
      <div className={`${styles.dataTable} ${styles[size]} ${className}`}>
        <div className={styles.loadingContainer}>
          <div className={styles.spinner}></div>
          <p>Carregando dados...</p>
        </div>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className={`${styles.dataTable} ${styles[size]} ${className}`}>
        <div className={styles.emptyContainer}>
          <div className={styles.emptyIcon}>📊</div>
          <p className={styles.emptyText}>{emptyText}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.dataTable} ${styles[size]} ${className}`}>
      <div className={styles.tableContainer}>
        <table className={`${styles.table} ${striped ? styles.striped : ''} ${hoverable ? styles.hoverable : ''}`}>
          <thead className={styles.thead}>
            <tr>
              {columns.map((column, index) => (
                <th
                  key={`${column.key as string}-${index}`}
                  className={`${styles.th} ${column.className || ''} ${styles[`align-${column.align || 'left'}`]}`}
                  style={{ width: column.width }}
                  onClick={column.sortable ? () => handleSort(column.key as string) : undefined}
                >
                  <div className={styles.thContent}>
                    <span>{column.title}</span>
                    {column.sortable && (
                      <div className={styles.sortIcons}>
                        <span 
                          className={`${styles.sortIcon} ${
                            sortConfig?.key === column.key && sortConfig.direction === 'asc' 
                              ? styles.active 
                              : ''
                          }`}
                        >
                          ▲
                        </span>
                        <span 
                          className={`${styles.sortIcon} ${
                            sortConfig?.key === column.key && sortConfig.direction === 'desc' 
                              ? styles.active 
                              : ''
                          }`}
                        >
                          ▼
                        </span>
                      </div>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className={styles.tbody}>
            {paginatedData.map((record, index) => (
              <tr
                key={getRowKey(record, index)}
                className={`${styles.tr} ${onRowClick ? styles.clickable : ''}`}
                onClick={onRowClick ? () => onRowClick(record, index) : undefined}
              >
                {columns.map((column, colIndex) => (
                  <td
                    key={`${column.key as string}-${colIndex}`}
                    className={`${styles.td} ${column.className || ''} ${styles[`align-${column.align || 'left'}`]}`}
                  >
                    {renderCell(column, record, index)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pagination && totalPages > 1 && (
        <div className={styles.pagination}>
          <div className={styles.paginationInfo}>
            {pagination.showTotal && (
              <span className={styles.totalInfo}>
                Mostrando {startItem}-{endItem} de {totalItems} itens
              </span>
            )}
            {pagination.showSizeChanger && (
              <div className={styles.pageSizeSelector}>
                <label>Itens por página:</label>
                <select
                  value={pageSize}
                  onChange={(e) => handlePageSizeChange(Number(e.target.value))}
                  className={styles.pageSizeSelect}
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                  <option value={50}>50</option>
                </select>
              </div>
            )}
          </div>

          <div className={styles.paginationControls}>
            <button
              className={`${styles.pageButton} ${styles.prevNext}`}
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              ‹ Anterior
            </button>

            {getPageNumbers().map((page, index) => (
              <button
                key={index}
                className={`${styles.pageButton} ${
                  page === currentPage ? styles.active : ''
                } ${typeof page === 'string' ? styles.ellipsis : ''}`}
                onClick={typeof page === 'number' ? () => handlePageChange(page) : undefined}
                disabled={typeof page === 'string'}
              >
                {page}
              </button>
            ))}

            <button
              className={`${styles.pageButton} ${styles.prevNext}`}
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Próxima ›
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
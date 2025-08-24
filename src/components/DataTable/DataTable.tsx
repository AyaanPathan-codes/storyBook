import { useState, useMemo } from "react";
import type { DataTableProps, Column } from "./DataTable.types"; 
import { Loader2 } from "lucide-react";

function DataTable<T extends { [key: string]: any }>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
}: DataTableProps<T>) {
  const [sortColumn, setSortColumn] = useState<keyof T | null>(null);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [selectedRows, setSelectedRows] = useState<T[]>([]);

  const handleSort = (col: Column<T>) => {
    if (!col.sortable) return;
    if (sortColumn === col.dataIndex) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortColumn(col.dataIndex);
      setSortOrder("asc");
    }
  };

  const handleRowSelect = (row: T) => {
    let newSelection: T[] = [];
    if (selectedRows.includes(row)) {
      newSelection = selectedRows.filter((r) => r !== row);
    } else {
      newSelection = selectable ? [...selectedRows, row] : [row];
    }
    setSelectedRows(newSelection);
    onRowSelect?.(newSelection);
  };

  const sortedData = useMemo(() => {
    if (!sortColumn) return data;
    return [...data].sort((a, b) => {
      const valA = a[sortColumn];
      const valB = b[sortColumn];
      if (valA > valB) return sortOrder === "asc" ? 1 : -1;
      if (valA < valB) return sortOrder === "asc" ? -1 : 1;
      return 0;
    });
  }, [data, sortColumn, sortOrder]);

  return (
    <div className="overflow-x-auto shadow rounded-lg border border-gray-200 relative">
      {loading && (
        <div
          className="absolute inset-0 bg-white/70 flex justify-center items-center z-10 rounded-lg"
          role="status"
          aria-label="Loading table"
        >
          <Loader2 className="animate-spin w-8 h-8 text-gray-500" />
        </div>
      )}

      {data.length === 0 && !loading ? (
        <div className="p-6 text-center text-gray-500">No data available</div>
      ) : (
        <table className="min-w-full divide-y divide-gray-200 table-auto">
          <thead className="bg-gray-50 sticky top-0 z-5">
            <tr>
              {selectable && <th className="px-6 py-3 border-b"></th>}
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`px-6 py-3 text-left border-b cursor-pointer select-none ${
                    col.sortable ? "hover:text-blue-600" : ""
                  }`}
                  onClick={() => handleSort(col)}
                  scope="col"
                  aria-sort={
                    sortColumn === col.dataIndex
                      ? sortOrder === "asc"
                        ? "ascending"
                        : "descending"
                      : "none"
                  }
                >
                  <div className="flex items-center gap-1">
                    {col.title}
                    {sortColumn === col.dataIndex && (
                      <span className="text-sm">{sortOrder === "asc" ? "↑" : "↓"}</span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedData.map((row, idx) => (
              <tr
                key={idx}
                className={`hover:bg-gray-50 transition-colors duration-200 ${
                  selectedRows.includes(row) ? "bg-blue-100" : ""
                }`}
              >
                {selectable && (
                  <td className="px-6 py-3 border-b text-center">
                    <input
                      type="checkbox"
                      checked={selectedRows.includes(row)}
                      readOnly
                      aria-label={`Select row ${idx + 1}`}
                      className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                      onClick={() => handleRowSelect(row)}
                    />
                  </td>
                )}
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className="px-6 py-3 border-b text-gray-700"
                    role="cell"
                  >
                    {row[col.dataIndex]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default DataTable;
export type { Column, DataTableProps };

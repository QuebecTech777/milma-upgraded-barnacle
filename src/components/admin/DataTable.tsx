import { ChevronDown, Filter, Search } from "lucide-react";

export function StatusBadge({ status }: { status: string }) {
  let color = "bg-slate-100 text-slate-700 border-slate-200";
  if (status === "Approved" || status === "Selected" || status === "Completed") color = "bg-emerald-50 text-emerald-700 border-emerald-200";
  if (status === "Pending" || status === "Under Review") color = "bg-amber-50 text-amber-700 border-amber-200";
  if (status === "Rejected") color = "bg-red-50 text-red-700 border-red-200";
  if (status === "Verified" || status === "Shortlisted") color = "bg-blue-50 text-blue-700 border-blue-200";

  return (
    <span className={`px-3 py-1 text-xs font-bold rounded-full border ${color}`}>
      {status}
    </span>
  );
}

interface Column {
  key: string;
  header: string;
  render?: (row: any) => React.ReactNode;
}

interface DataTableProps {
  columns: Column[];
  data: any[];
  onRowClick?: (row: any) => void;
  searchPlaceholder?: string;
}

export function DataTable({ columns, data, onRowClick, searchPlaceholder = "Search records..." }: DataTableProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full w-full">
      <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
        <div className="relative w-72">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input 
            type="text" 
            placeholder={searchPlaceholder} 
            className="w-full bg-white border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-sm outline-none focus:border-blue-500 transition-colors"
          />
        </div>
        <div>
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
            <Filter className="h-4 w-4" /> Filter
          </button>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
            <tr>
              {columns.map((col) => (
                <th key={col.key} className="px-6 py-4 font-semibold uppercase tracking-wider text-xs">
                  {col.header}
                </th>
              ))}
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.map((row, i) => (
              <tr 
                key={i} 
                onClick={() => onRowClick && onRowClick(row)}
                className={`hover:bg-slate-50 transition-colors ${onRowClick ? 'cursor-pointer' : ''}`}
              >
                {columns.map((col) => (
                  <td key={col.key} className="px-6 py-4 text-slate-700 font-medium">
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
                <td className="px-6 py-4 text-right">
                  {onRowClick && (
                    <button className="text-blue-600 font-semibold hover:text-blue-800 text-sm">
                      View
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan={columns.length + 1} className="px-6 py-12 text-center text-slate-400">
                  No records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

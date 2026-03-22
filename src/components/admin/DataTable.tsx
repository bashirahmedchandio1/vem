"use client";

import { 
  ChevronLeft, 
  ChevronRight, 
  Search, 
  Filter, 
  Download,
  MoreHorizontal
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";


interface Column {
  header: string;
  accessorKey: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  cell?: (row: any) => React.ReactNode;
}

interface DataTableProps {
  columns: Column[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any[];
  title: string;
  description: string;
  searchPlaceholder?: string;
}

export default function DataTable({ 
  columns, 
  data, 
  title, 
  description,
  searchPlaceholder = "Search records..."
}: DataTableProps) {
  return (
    <div className="bg-white dark:bg-slate-950 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden flex flex-col h-full">
      <div className="px-8 py-6 border-b border-gray-200 dark:border-gray-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white leading-tight">{title}</h2>
          <p className="text-sm text-gray-500 mt-1">{description}</p>
        </div>
        <div className="flex items-center gap-2">
            <Button variant="outline" className="rounded-xl h-10 px-4 border-gray-200 dark:border-gray-800">
                <Download className="h-4 w-4 mr-2" />
                Export
            </Button>
            <Button className="bg-[#b00b31] hover:bg-[#900a28] rounded-xl h-10 px-6 shadow-lg shadow-[#b00b31]/10">
                Add New
            </Button>
        </div>
      </div>

      <div className="px-8 py-4 bg-gray-50/50 dark:bg-slate-900/50 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input 
                className="pl-10 h-10 bg-white dark:bg-slate-950 border-gray-200 dark:border-gray-800 rounded-xl"
                placeholder={searchPlaceholder}
            />
        </div>
        <Button variant="outline" className="rounded-xl h-10 border-gray-200 dark:border-gray-800 text-gray-600">
            <Filter className="h-4 w-4 mr-2" />
            Filters
        </Button>
      </div>

      <div className="flex-1 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-100 dark:border-gray-800 bg-gray-50/30 dark:bg-slate-900/30">
              {columns.map((column) => (
                <th 
                    key={column.accessorKey} 
                    className="px-8 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider"
                >
                  {column.header}
                </th>
              ))}
              <th className="px-8 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {data.map((row, i) => (
              <tr key={i} className="hover:bg-gray-50/50 dark:hover:bg-slate-900/40 transition-colors">
                {columns.map((column) => (
                  <td key={column.accessorKey} className="px-8 py-4">
                    {column.cell ? column.cell(row) : (
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            {row[column.accessorKey]}
                        </span>
                    )}
                  </td>
                ))}
                <td className="px-8 py-4 text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="rounded-xl border-gray-200 dark:border-gray-800 w-40">
                      <DropdownMenuItem className="rounded-lg">Edit Details</DropdownMenuItem>
                      <DropdownMenuItem className="rounded-lg">View Profile</DropdownMenuItem>
                      <DropdownMenuItem className="text-rose-600 dark:text-rose-400 rounded-lg">Suspended</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-8 py-4 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-slate-950 flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Showing <span className="font-bold text-gray-900 dark:text-white">1</span> to <span className="font-bold text-gray-900 dark:text-white">{data.length}</span> of <span className="font-bold text-gray-900 dark:text-white">2,450</span> entries
        </p>
        <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" className="h-9 w-9 rounded-lg border-gray-200 dark:border-gray-800">
                <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="flex items-center gap-1">
                <Button variant="secondary" className="h-9 w-9 p-0 bg-[#b00b31] text-white hover:bg-[#b00b31]/90 rounded-lg font-bold">1</Button>
                <Button variant="ghost" className="h-9 w-9 p-0 rounded-lg">2</Button>
                <Button variant="ghost" className="h-9 w-9 p-0 rounded-lg">3</Button>
            </div>
            <Button variant="outline" size="icon" className="h-9 w-9 rounded-lg border-gray-200 dark:border-gray-800">
                <ChevronRight className="h-4 w-4" />
            </Button>
        </div>
      </div>
    </div>
  );
}

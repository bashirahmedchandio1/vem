"use client";

import DataTable from "@/components/admin/DataTable";
import { Badge } from "@/components/ui/badge";

import { 
  Building2, 
  Mail,
  Plus
} from "lucide-react";
import { Button } from "@/components/ui/button";

const contacts = [
  {
    id: "CON-001",
    name: "Alex Thompson",
    email: "alex.t@google.com",
    company: "Google",
    position: "Senior Engineer",
    tags: ["VIP", "Speaker", "Tech"],
    lastActive: "2h ago"
  },
  {
    id: "CON-002",
    name: "Sarah Jenkins",
    email: "s.jenkins@microsoft.com",
    company: "Microsoft",
    position: "Product Manager",
    tags: ["Early Bird", "Marketing"],
    lastActive: "1d ago"
  },
  {
    id: "CON-003",
    name: "Michael Chen",
    email: "m.chen@amazon.com",
    company: "Amazon",
    position: "Solutions Architect",
    tags: ["VIP", "Cloud"],
    lastActive: "5h ago"
  },
  {
    id: "CON-004",
    name: "Emily Rodriguez",
    email: "emily.r@meta.com",
    company: "Meta",
    position: "Design Lead",
    tags: ["Designer", "UX"],
    lastActive: "3d ago"
  },
  {
    id: "CON-005",
    name: "David Wilson",
    email: "david@netflix.com",
    company: "Netflix",
    position: "Infrastructure Lead",
    tags: ["SRE", "Security"],
    lastActive: "1w ago"
  }
];

export default function ContactsPage() {
  const columns = [
    {
      header: "Contact",
      accessorKey: "name",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      cell: (row: any) => (
        <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center font-bold text-[#b00b31] border border-gray-100 dark:border-gray-800">
                {row.name[0]}
            </div>
            <div>
                <p className="text-sm font-bold text-gray-900 dark:text-white leading-none mb-1">{row.name}</p>
                <div className="flex items-center gap-1.5">
                    <Mail className="h-3 w-3 text-gray-400" />
                    <span className="text-[10px] text-gray-500 font-medium lowercase">{row.email}</span>
                </div>
            </div>
        </div>
      )
    },
    {
      header: "Organization",
      accessorKey: "company",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      cell: (row: any) => (
        <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5 text-gray-400" />
                <span className="text-sm font-bold text-gray-700 dark:text-gray-300">{row.company}</span>
            </div>
            <span className="text-[10px] text-gray-500 font-medium ml-5">{row.position}</span>
        </div>
      )
    },
    {
      header: "Segmentation Tags",
      accessorKey: "tags",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      cell: (row: any) => (
        <div className="flex flex-wrap gap-1.5 max-w-[200px]">
            {row.tags.map((tag: string) => (
                <Badge key={tag} variant="outline" className="rounded-lg bg-gray-50 dark:bg-slate-900 text-gray-600 dark:text-gray-400 border-none font-bold text-[9px] uppercase tracking-wider py-0 px-2 h-5">
                    {tag}
                </Badge>
            ))}
            <Button variant="ghost" size="icon" className="h-5 w-5 rounded-full bg-gray-100 dark:bg-slate-800 text-gray-400 hover:text-[#b00b31]">
                <Plus className="h-3 w-3" />
            </Button>
        </div>
      )
    },
    {
        header: "Engagement",
        accessorKey: "lastActive",
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      cell: (row: any) => (
            <div className="flex flex-col">
                <span className="text-sm font-bold text-gray-900 dark:text-white">{row.lastActive}</span>
                <span className="text-[10px] text-gray-500 font-medium uppercase tracking-widest">Last Activity</span>
            </div>
        )
    }
  ];

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex items-baseline justify-between shrink-0">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">Contact Intelligence</h1>
          <p className="text-gray-500 mt-1">Holistic view of all attendees, organizations, and their engagement profile.</p>
        </div>
        <div className="flex items-center gap-2">
            <Button variant="outline" className="rounded-xl border-gray-200 dark:border-gray-800">Import CSV</Button>
            <Button className="bg-[#b00b31] hover:bg-[#900a28] rounded-xl shadow-lg shadow-[#b00b31]/20 px-6">New Contact</Button>
        </div>
      </div>

      <div className="flex-1 min-h-0">
        <DataTable 
          title="Master CRM Database"
          description="View and manage detailed contact records, company affiliations, and behavioral tags."
          columns={columns}
          data={contacts}
          searchPlaceholder="Search by name, company, or tag..."
        />
      </div>
    </div>
  );
}

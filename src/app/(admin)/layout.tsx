import AdminSidebar from "@/components/admin/AdminSidebar";
import { Bell, Search, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-gray-50 dark:bg-slate-900 overflow-hidden">
      <AdminSidebar />
      <div className="flex flex-col flex-1 w-0 overflow-hidden">
        <header className="relative z-10 flex shrink-0 h-16 bg-white dark:bg-slate-950 border-b border-gray-200 dark:border-gray-800">
          <div className="flex flex-1 px-4 justify-between sm:px-6 lg:px-8">
            <div className="flex flex-1 items-center">
              <div className="w-full max-w-lg lg:max-w-xs relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-[#b00b31] transition-colors">
                  <Search className="h-4 w-4" />
                </div>
                <Input
                  className="block w-full pl-10 pr-3 py-2 border-transparent bg-gray-100 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-[#b00b31]/20 focus:border-[#b00b31] rounded-xl sm:text-sm transition-all"
                  placeholder="Universal Search..."
                  type="search"
                />
              </div>
            </div>
            <div className="ml-4 flex items-center md:ml-6 space-x-4">
              <Button variant="ghost" size="icon" className="relative text-gray-500 hover:text-gray-600 dark:text-gray-400 dark:hover:text-gray-300">
                <Bell className="h-5 w-5" />
                <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-[#b00b31] ring-2 ring-white dark:ring-slate-950"></span>
              </Button>
              
              <div className="h-8 w-px bg-gray-200 dark:bg-gray-800 hidden sm:block"></div>
              
              <div className="flex items-center gap-3">
                <div className="hidden sm:block text-right">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">Admin Hub</p>
                    <p className="text-xs text-gray-500">Superuser Access</p>
                </div>
                <Button variant="outline" size="icon" className="h-9 w-9 rounded-full border-gray-200 dark:border-gray-800 bg-white dark:bg-slate-950 p-0 overflow-hidden transition-hover hover:ring-2 hover:ring-[#b00b31]/20">
                    <User className="h-5 w-5 text-gray-500" />
                </Button>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 relative overflow-y-auto focus:outline-none bg-gray-50/50 dark:bg-slate-900/50">
          <div className="py-6 h-full">
            <div className="mx-auto px-4 sm:px-6 lg:px-8 h-full">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

"use client";

import { 
  CreditCard, 
  Mail, 
  ShieldCheck, 
  Lock,
  Save,
  RefreshCw,
  Percent,
  Server
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function SettingsPage() {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">System Configuration</h1>
          <p className="text-gray-500 mt-1">Manage global platform parameters, financial logic, and communication templates.</p>
        </div>
        <div className="flex gap-3">
            <Button variant="outline" className="rounded-xl border-gray-200 dark:border-gray-800">
                <RefreshCw className="h-4 w-4 mr-2" />
                Reset Defaults
            </Button>
            <Button className="bg-[#b00b31] hover:bg-[#900a28] rounded-xl shadow-lg shadow-[#b00b31]/20">
                <Save className="h-4 w-4 mr-2" />
                Apply Changes
            </Button>
        </div>
      </div>

      <Tabs defaultValue="financial" className="w-full">
        <TabsList className="bg-white dark:bg-slate-950 border border-gray-200 dark:border-gray-800 p-1 rounded-2xl h-14 mb-8">
          <TabsTrigger value="financial" className="rounded-xl h-full px-6 data-[state=active]:bg-[#b00b31] data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-[#b00b31]/20 transition-all">
              <Percent className="h-4 w-4 mr-2" />
              Financial Logic
          </TabsTrigger>
          <TabsTrigger value="payments" className="rounded-xl h-full px-6 data-[state=active]:bg-[#b00b31] data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-[#b00b31]/20 transition-all">
              <CreditCard className="h-4 w-4 mr-2" />
              Payment Gateway
          </TabsTrigger>
          <TabsTrigger value="email" className="rounded-xl h-full px-6 data-[state=active]:bg-[#b00b31] data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-[#b00b31]/20 transition-all">
              <Mail className="h-4 w-4 mr-2" />
              Communication
          </TabsTrigger>
          <TabsTrigger value="security" className="rounded-xl h-full px-6 data-[state=active]:bg-[#b00b31] data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-[#b00b31]/20 transition-all">
              <ShieldCheck className="h-4 w-4 mr-2" />
              Platform Security
          </TabsTrigger>
        </TabsList>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
                <TabsContent value="financial" className="mt-0 space-y-6">
                    <div className="bg-white dark:bg-slate-950 rounded-3xl p-8 border border-gray-200 dark:border-gray-800 shadow-sm">
                        <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                           <Percent className="h-5 w-5 text-[#b00b31]" />
                           Platform Service Fees
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-3">
                                <Label className="text-sm font-bold text-gray-700 dark:text-gray-300">Basic Platform Fee (%)</Label>
                                <Input type="number" defaultValue={10} className="rounded-xl h-12 border-gray-200 dark:border-gray-800 focus:ring-[#b00b31] focus:border-[#b00b31]" />
                                <p className="text-xs text-gray-500">Global commission taken from every successful ticket sale.</p>
                            </div>
                            <div className="space-y-3">
                                <Label className="text-sm font-bold text-gray-700 dark:text-gray-300">Fixed Transaction Fee ($)</Label>
                                <Input type="number" defaultValue={0.50} className="rounded-xl h-12 border-gray-200 dark:border-gray-800 focus:ring-[#b00b31] focus:border-[#b00b31]" />
                                <p className="text-xs text-gray-500">Static amount charged per transaction to cover infrastructure.</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-slate-950 rounded-3xl p-8 border border-gray-200 dark:border-gray-800 shadow-sm">
                        <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                           <RefreshCw className="h-4 w-4 text-[#b00b31]" />
                           Payout Frequencies
                        </h3>
                        <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-gray-800">
                            <div>
                                <p className="text-sm font-bold text-gray-900 dark:text-white">Automatic Weekly Payouts</p>
                                <p className="text-xs text-gray-500">Settle organizer balances every Sunday at midnight.</p>
                            </div>
                            <Switch defaultChecked />
                        </div>
                    </div>
                </TabsContent>

                <TabsContent value="payments" className="mt-0 space-y-6">
                     <div className="bg-white dark:bg-slate-950 rounded-3xl p-8 border border-gray-200 dark:border-gray-800 shadow-sm">
                        <div className="flex items-center gap-4 mb-8">
                             <div className="h-12 w-12 rounded-2xl bg-indigo-50 flex items-center justify-center">
                                 <CreditCard className="h-6 w-6 text-indigo-600" />
                             </div>
                             <div>
                                 <h3 className="text-lg font-bold">Stripe Connect Integration</h3>
                                 <p className="text-sm text-gray-500">Infrastructure for multi-party payments and payouts.</p>
                             </div>
                        </div>
                        <div className="space-y-6">
                            <div className="space-y-3">
                                <Label className="text-sm font-bold">Stripe Public Key</Label>
                                <Input type="password" value="pk_live_************************" className="rounded-xl h-12 border-gray-200 dark:border-gray-800 font-mono text-sm" readOnly />
                            </div>
                            <div className="space-y-3">
                                <Label className="text-sm font-bold">Stripe Webhook Secret</Label>
                                <Input type="password" value="whsec_************************" className="rounded-xl h-12 border-gray-200 dark:border-gray-800 font-mono text-sm" readOnly />
                            </div>
                        </div>
                    </div>
                </TabsContent>

                <TabsContent value="email" className="mt-0 space-y-6">
                    <div className="bg-white dark:bg-slate-950 rounded-3xl p-8 border border-gray-200 dark:border-gray-800 shadow-sm">
                        <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                           <Mail className="h-4 w-4 text-[#b00b31]" />
                           Email Notification Templates
                        </h3>
                        <div className="grid grid-cols-1 gap-4">
                            {["Welcome Internal", "Ticket Confirmation", "Event Approved", "Payout Successful"].map(t => (
                                <div key={t} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-gray-800 hover:border-[#b00b31]/30 transition-colors cursor-pointer group">
                                    <span className="text-sm font-bold text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">{t}</span>
                                    <Button variant="ghost" size="sm" className="text-[#b00b31] font-bold">Edit Design</Button>
                                </div>
                            ))}
                        </div>
                    </div>
                </TabsContent>
            </div>

            <div className="space-y-8">
                <div className="bg-slate-900 dark:bg-black rounded-3xl p-8 text-white shadow-xl">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="h-10 w-10 rounded-xl bg-[#b00b31]/20 flex items-center justify-center">
                            <Server className="h-5 w-5 text-[#b00b31]" />
                        </div>
                        <h4 className="font-bold">System Health</h4>
                    </div>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-400">Database</span>
                            <span className="text-sm font-bold text-emerald-400">Connected</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-400">Auth Service</span>
                            <span className="text-sm font-bold text-emerald-400">99.9% Up</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-400">Storage (S3)</span>
                            <span className="text-sm font-bold text-emerald-400">Active</span>
                        </div>
                    </div>
                    <div className="mt-8 pt-8 border-t border-white/5">
                        <Button className="w-full bg-[#b00b31] hover:bg-[#b00b31]/90 rounded-xl font-bold">Run Diagnostic</Button>
                    </div>
                </div>

                <div className="bg-white dark:bg-slate-950 rounded-3xl p-8 border border-gray-200 dark:border-gray-800 shadow-sm">
                    <h4 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                        <Lock className="h-4 w-4 text-gray-400" />
                        Admin Access
                    </h4>
                    <p className="text-xs text-gray-500 mb-6">Multi-factor authentication is required for all platform administrators.</p>
                    <div className="flex items-center justify-between border-t border-gray-100 dark:border-gray-800 pt-6">
                        <span className="text-sm font-bold">Enforce MFA</span>
                        <Switch defaultChecked />
                    </div>
                </div>
            </div>
        </div>
      </Tabs>
    </div>
  );
}

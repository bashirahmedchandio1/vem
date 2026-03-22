"use client";

import { 
  Globe, 
  Linkedin, 
  Twitter, 
  Github, 
  Camera,
  Shield,
  Bell,
  Network,
  Save,
  Trash2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

export default function ProfilePage() {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">Personal Identity</h1>
          <p className="text-gray-500 mt-1">Manage your platform presence and networking preferences.</p>
        </div>
        <div className="flex gap-3">
            <Button variant="outline" className="rounded-xl border-gray-200 dark:border-gray-800">
                Discard Changes
            </Button>
            <Button className="bg-[#b00b31] hover:bg-[#900a28] rounded-xl shadow-lg shadow-[#b00b31]/20">
                <Save className="h-4 w-4 mr-2" />
                Update Profile
            </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
              {/* Profile Card */}
              <div className="bg-white dark:bg-slate-950 rounded-[2.5rem] p-10 border border-gray-100 dark:border-gray-800 shadow-sm space-y-8">
                  <div className="flex items-center gap-8">
                      <div className="relative group">
                          <div className="h-32 w-32 rounded-[2rem] bg-gray-100 dark:bg-slate-900 overflow-hidden ring-4 ring-gray-50 dark:ring-slate-900 shadow-xl">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" alt="Profile" className="h-full w-full object-cover" />
                          </div>
                          <button className="absolute -bottom-2 -right-2 h-10 w-10 bg-[#b00b31] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-[#b00b31]/30 hover:scale-110 transition-transform">
                              <Camera className="h-5 w-5" />
                          </button>
                      </div>
                      <div className="space-y-1">
                          <h3 className="text-2xl font-black text-gray-900 dark:text-white">Alex Thompson</h3>
                          <p className="text-sm font-bold text-gray-400 font-mono">ID: ATT-7729-XE</p>
                          <div className="flex gap-2 mt-2">
                              {["Full-Stack Developer", "AI Enthusiast", "Speaker"].map(tag => (
                                  <span key={tag} className="px-3 py-1 bg-gray-50 dark:bg-slate-900 text-[10px] font-bold text-gray-500 uppercase rounded-lg border border-gray-100 dark:border-gray-800">
                                      {tag}
                                  </span>
                              ))}
                          </div>
                      </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                          <Label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Full Name</Label>
                          <Input defaultValue="Alex Thompson" className="h-12 rounded-2xl border-gray-100 dark:border-gray-800 focus:ring-[#b00b31]" />
                      </div>
                      <div className="space-y-3">
                          <Label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Professional Headline</Label>
                          <Input defaultValue="Senior Full-Stack Engineer @ TechFlow" className="h-12 rounded-2xl border-gray-100 dark:border-gray-800 focus:ring-[#b00b31]" />
                      </div>
                      <div className="md:col-span-2 space-y-3">
                          <Label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Short Biography</Label>
                          <Textarea 
                            defaultValue="Passionate about building scalable distributed systems and creating immersive virtual user experiences. Currently exploring the intersection of AI and real-time communication."
                            className="min-h-[120px] rounded-[2rem] border-gray-100 dark:border-gray-800 focus:ring-[#b00b31] resize-none"
                          />
                      </div>
                  </div>
              </div>

              {/* Social Accounts */}
              <div className="bg-white dark:bg-slate-950 rounded-[2.5rem] p-10 border border-gray-100 dark:border-gray-800 shadow-sm">
                   <h3 className="text-lg font-bold mb-8 flex items-center gap-3">
                       <Globe className="h-5 w-5 text-[#b00b31]" />
                       Connectivity & Socials
                   </h3>
                   <div className="space-y-4">
                       {[
                           { icon: Linkedin, label: "LinkedIn Profile", value: "linkedin.com/in/alex-thompson" },
                           { icon: Github, label: "GitHub Repository", value: "github.com/athompson" },
                           { icon: Twitter, label: "Twitter / X Handle", value: "@alex_codes" }
                       ].map((social) => (
                           <div key={social.label} className="flex flex-col md:flex-row md:items-center gap-4 p-4 bg-gray-50 dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-gray-800 group hover:border-[#b00b31]/30 transition-colors">
                               <div className="flex items-center gap-3 md:w-48 shrink-0">
                                   <social.icon className="h-4 w-4 text-gray-400 group-hover:text-[#b00b31] transition-colors" />
                                   <span className="text-xs font-bold text-gray-600">{social.label}</span>
                               </div>
                               <Input defaultValue={social.value} className="h-10 rounded-xl border-none bg-transparent font-medium text-sm focus:ring-0" />
                           </div>
                       ))}
                   </div>
              </div>
          </div>

          <div className="space-y-8">
              {/* Networking Controls */}
              <div className="bg-slate-900 dark:bg-black rounded-[2.5rem] p-8 text-white shadow-xl shadow-slate-900/20">
                  <div className="flex items-center gap-4 mb-6">
                      <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center">
                          <Network className="h-5 w-5 text-[#b00b31]" />
                      </div>
                      <h4 className="font-bold">Networking Mode</h4>
                  </div>
                  <p className="text-xs text-gray-400 mb-8 leading-relaxed">Adjust how other attendees can interact with you during live events and in networking chambers.</p>
                  
                  <div className="space-y-6">
                      <div className="flex items-center justify-between">
                          <div>
                              <p className="text-sm font-bold">Profile Visibility</p>
                              <p className="text-[10px] text-gray-500 font-bold uppercase">Show in attendee lists</p>
                          </div>
                          <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                          <div>
                              <p className="text-sm font-bold">1-on-1 Requests</p>
                              <p className="text-[10px] text-gray-500 font-bold uppercase">Enable meeting invites</p>
                          </div>
                          <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                          <div>
                              <p className="text-sm font-bold">In-Event Chat</p>
                              <p className="text-[10px] text-gray-500 font-bold uppercase">Direct messages enabled</p>
                          </div>
                          <Switch />
                      </div>
                  </div>
              </div>

              {/* Data & Privacy */}
              <div className="bg-white dark:bg-slate-950 rounded-[2.5rem] p-8 border border-gray-100 dark:border-gray-800 shadow-sm space-y-6">
                  <h4 className="font-bold text-gray-900 dark:text-white flex items-center gap-3 mb-4">
                      <Shield className="h-4 w-4 text-gray-400" />
                      Security & Privacy
                  </h4>
                  <div className="space-y-4">
                      <Button variant="outline" className="w-full justify-start h-12 rounded-xl border-gray-100 dark:border-gray-800 text-sm font-bold text-gray-600">
                          <Bell className="h-4 w-4 mr-3" />
                          Notification Settings
                      </Button>
                      <Button variant="outline" className="w-full justify-start h-12 rounded-xl border-rose-100 bg-rose-50/20 hover:bg-rose-50 text-sm font-bold text-rose-600">
                          <Trash2 className="h-4 w-4 mr-3" />
                          Request Data Erasure
                      </Button>
                  </div>
              </div>
          </div>
      </div>
    </div>
  );
}

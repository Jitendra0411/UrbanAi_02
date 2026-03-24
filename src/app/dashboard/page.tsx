"use client";

import React from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { LayoutDashboard, Camera, MapPin, FileText, Settings, LogOut } from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();

  const mockComplaints = [
    { id: "A7X3K9", type: "Pothole", date: "24 Mar 2026", status: "Submitted" },
    { id: "B9M2L1", type: "Streetlight", date: "12 Feb 2026", status: "Resolved" },
    { id: "C4V8N3", type: "Garbage", date: "05 Jan 2026", status: "Inspected" },
  ];

  return (
    <div className="min-h-screen flex bg-olive-900 relative overflow-hidden">
      
      {/* Sidebar */}
      <div className="w-64 border-r border-gold-border hidden lg:flex flex-col justify-between py-12 px-8 relative">
        <div className="absolute bottom-0 left-0 -rotate-90 origin-bottom-left ml-4 mb-32 opacity-10">
          <span className="font-serif italic text-6xl text-gold-500 whitespace-nowrap">CIVICAI 2026</span>
        </div>

        <div className="z-10">
          <h2 className="font-serif text-2xl text-gold-500 italic mb-12">CivicAI</h2>
          <nav className="space-y-6">
            <a href="#" className="flex items-center gap-4 text-gold-500 uppercase tracking-widest text-[10px] font-bold group">
              <LayoutDashboard size={14} className="group-hover:scale-125 transition-transform" /> Dashboard
            </a>
            <a href="/capture" className="flex items-center gap-4 text-cream-200 uppercase tracking-widest text-[10px] font-bold group hover:text-gold-500 transition-colors">
              <Camera size={14} className="group-hover:scale-125 transition-transform" /> New Input
            </a>
            <a href="/map" className="flex items-center gap-4 text-cream-200 uppercase tracking-widest text-[10px] font-bold group hover:text-gold-500 transition-colors">
              <MapPin size={14} className="group-hover:scale-125 transition-transform" /> Map View
            </a>
            <a href="#" className="flex items-center gap-4 text-cream-200 uppercase tracking-widest text-[10px] font-bold group hover:text-gold-500 transition-colors">
              <FileText size={14} className="group-hover:scale-125 transition-transform" /> History
            </a>
          </nav>
        </div>

        <div className="z-10 space-y-6">
          <a href="#" className="flex items-center gap-4 text-cream-200 uppercase tracking-widest text-[10px] font-bold group hover:text-gold-500 transition-colors">
            <Settings size={14} className="group-hover:scale-125 transition-transform" /> Settings
          </a>
          <button onClick={() => router.push("/")} className="w-full flex items-center gap-4 text-cream-200 uppercase tracking-widest text-[10px] font-bold group hover:text-error transition-colors bg-transparent border-none text-left cursor-pointer">
            <LogOut size={14} className="group-hover:scale-125 transition-transform" /> Exit
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 lg:p-16 overflow-y-auto h-screen">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-5xl mx-auto"
        >
          <div className="flex justify-between items-end border-b border-gold-border pb-8 mb-12">
            <div>
              <span className="uppercase tracking-widest text-cream-200 text-[10px] font-bold block mb-2">Welcome Back</span>
              <h1 className="font-serif text-4xl">Citizen Dashboard</h1>
            </div>
            <button onClick={() => router.push("/capture")} className="btn-primary px-8">New Report</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 relative">
            
            {/* Stat Cards - Horizontal Strip Style */}
            <Card className="p-8 border-t-2 border-t-gold-500 relative group overflow-hidden">
              <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity font-serif italic text-8xl text-gold-500">01</div>
              <h3 className="uppercase tracking-widest text-[10px] text-cream-200 font-bold mb-4">Total Handled</h3>
              <p className="font-serif text-5xl text-gold-500">14</p>
            </Card>

            <Card className="p-8 border-t-2 border-t-success relative group overflow-hidden">
              <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity font-serif italic text-8xl text-success">02</div>
              <h3 className="uppercase tracking-widest text-[10px] text-cream-200 font-bold mb-4">Resolved</h3>
              <p className="font-serif text-5xl text-success">11</p>
            </Card>

            {/* Reliability Score Ring */}
            <Card className="p-8 flex items-center justify-between border border-gold-border group hover:border-gold-500 transition-colors">
              <div>
                <h3 className="uppercase tracking-widest text-[10px] text-cream-200 font-bold mb-2">Civic Score</h3>
                <p className="font-sans text-xl text-cream-100 mb-2">Tier I Member</p>
                <span className="text-xs text-gold-500">High Reliability</span>
              </div>
              <div className="w-20 h-20 rounded-full border border-gold-border relative flex items-center justify-center">
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                  <circle cx="40" cy="40" r="38" fill="none" stroke="rgba(201,184,130,0.2)" strokeWidth="2" />
                  <circle cx="40" cy="40" r="38" fill="none" stroke="#C9B882" strokeWidth="2" strokeDasharray="238" strokeDashoffset="40" className="transition-all duration-1000" />
                </svg>
                <span className="font-serif italic text-xl">A</span>
              </div>
            </Card>
          </div>

          {/* Table */}
          <div>
            <h3 className="font-serif text-2xl mb-6">Recent Records</h3>
            <div className="bg-olive-800/50 rounded-lg border border-gold-border p-6 overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr>
                    <th className="uppercase tracking-widest text-[10px] text-cream-200 font-bold pb-4 border-b border-gold-border">Ref ID</th>
                    <th className="uppercase tracking-widest text-[10px] text-cream-200 font-bold pb-4 border-b border-gold-border">Category</th>
                    <th className="uppercase tracking-widest text-[10px] text-cream-200 font-bold pb-4 border-b border-gold-border">File Date</th>
                    <th className="uppercase tracking-widest text-[10px] text-cream-200 font-bold pb-4 border-b border-gold-border">Status</th>
                    <th className="uppercase tracking-widest text-[10px] text-cream-200 font-bold pb-4 border-b border-gold-border text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {mockComplaints.map((c, i) => (
                    <tr key={i} className="group hover:bg-olive-800 transition-colors cursor-pointer border-b border-gold-border/50 last:border-0" onClick={() => router.push(`/track/${c.id}`)}>
                      <td className="py-4 font-mono text-xs text-gold-500">GRM-26-{c.id}</td>
                      <td className="py-4 font-sans text-sm">{c.type}</td>
                      <td className="py-4 text-xs font-serif italic">{c.date}</td>
                      <td className="py-4">
                        <Badge color={c.status === "Resolved" ? "success" : c.status === "Submitted" ? "gold" : "warning"}>{c.status}</Badge>
                      </td>
                      <td className="py-4 text-right">
                        <span className="text-gold-500 opacity-0 group-hover:opacity-100 transition-opacity">Review →</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

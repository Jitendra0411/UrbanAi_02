"use client";

import React, { useState, useEffect } from "react";
import { Card } from "@/components/ui/Card";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

export default function AdminPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const donutData = [
    { name: "Pothole", value: 400, color: "#A63D2F" }, // Rust
    { name: "Garbage", value: 300, color: "#6B8F4E" }, // Olive
    { name: "Water", value: 300, color: "#3A6B8F" },   // Steel
    { name: "Light", value: 200, color: "#C4883A" },   // Amber
    { name: "Other", value: 100, color: "#C9B882" },   // Gold
  ];

  const barData = [
    { name: "Mon", tickets: 40 },
    { name: "Tue", tickets: 30 },
    { name: "Wed", tickets: 45 },
    { name: "Thu", tickets: 50 },
    { name: "Fri", tickets: 65 },
    { name: "Sat", tickets: 80 },
    { name: "Sun", tickets: 55 },
  ];

  const mockComplaints = [
    { id: "A7X3K9", type: "Pothole", loc: "120 Broadway", date: "24 Mar", status: "New" },
    { id: "B9M2L1", type: "Lighting", loc: "Central Park West", date: "23 Mar", status: "In Progress" },
    { id: "C4V8N3", type: "Garbage", loc: "Times Sq", date: "22 Mar", status: "Resolved" },
    { id: "X8M9P2", type: "Water", loc: "Wall St", date: "22 Mar", status: "Escalated" },
    { id: "T5Y1N8", type: "Pothole", loc: "5th Ave", date: "21 Mar", status: "Resolved" },
  ];

  return (
    <div className="min-h-screen bg-[#111310] relative overflow-hidden flex text-cream-100">
      
      {/* Background Watermark Faded */}
      <h1 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[25vw] font-serif italic text-gold-500 opacity-[0.03] pointer-events-none select-none tracking-tighter mix-blend-overlay">
        ADMIN
      </h1>

      <div className="w-64 border-r border-gold-border/30 hidden lg:block p-8 relative z-10 bg-[#0F1108]/50 backdrop-blur-sm">
        <h2 className="font-serif text-2xl text-gold-500 italic mb-12">CivicAI Command</h2>
        <nav className="space-y-6">
          <a href="#" className="uppercase tracking-widest text-[10px] font-bold block text-gold-500">Overview</a>
          <a href="#" className="uppercase tracking-widest text-[10px] font-bold block text-cream-200">Incidents</a>
          <a href="#" className="uppercase tracking-widest text-[10px] font-bold block text-cream-200">Analytics</a>
          <a href="#" className="uppercase tracking-widest text-[10px] font-bold block text-cream-200">Field Teams</a>
        </nav>
      </div>

      <div className="flex-1 p-8 lg:p-12 h-screen overflow-y-auto z-10">
        <div className="max-w-7xl mx-auto">
          
          <header className="flex justify-between items-end border-b border-gold-border/30 pb-6 mb-10">
            <div>
              <span className="uppercase tracking-widest text-cream-200 text-[10px] font-bold block mb-2">Executive Overview</span>
              <h1 className="font-serif text-4xl">System Metrics</h1>
            </div>
            <div className="flex gap-4">
              <select className="bg-transparent border border-gold-border text-cream-100 text-xs uppercase tracking-widest p-2 rounded focus:outline-none focus:border-gold-500 cursor-pointer">
                <option>Past 7 Days</option>
                <option>Past 30 Days</option>
                <option>Year to Date</option>
              </select>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Top Stat Cards */}
            <Card className="p-6 bg-[#161B0D]/80 border-gold-border/20">
              <h3 className="uppercase tracking-widest text-[10px] text-cream-200 font-bold mb-2">Active Incidents</h3>
              <p className="font-serif text-5xl text-gold-500">342</p>
              <div className="mt-4 text-[10px] text-success uppercase tracking-widest">+12% vs last week</div>
            </Card>
            <Card className="p-6 bg-[#161B0D]/80 border-gold-border/20">
              <h3 className="uppercase tracking-widest text-[10px] text-cream-200 font-bold mb-2">SLA Compliance</h3>
              <p className="font-serif text-5xl text-cream-100">94<span className="text-2xl text-gold-500">%</span></p>
              <div className="mt-4 text-[10px] text-warning uppercase tracking-widest">-2% vs last week</div>
            </Card>
            <Card className="p-6 bg-[#161B0D]/80 border-gold-border/20">
              <h3 className="uppercase tracking-widest text-[10px] text-cream-200 font-bold mb-2">Avg Resolution</h3>
              <p className="font-serif text-5xl text-gold-500">4.2<span className="text-2xl text-cream-200 ml-2 italic">Days</span></p>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <Card className="col-span-1 p-6 bg-[#161B0D]/80 border-gold-border/20 h-80 flex flex-col">
              <h3 className="uppercase tracking-widest text-[10px] text-cream-200 font-bold mb-4">Incident Distribution</h3>
              <div className="flex-1 w-full h-full relative pointer-events-none">
                {mounted && (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={donutData}
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={2}
                        dataKey="value"
                        stroke="none"
                      >
                        {donutData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ backgroundColor: "#161B0D", borderColor: "rgba(201,184,130,0.2)", color: "#EDE8D8" }} 
                        itemStyle={{ color: "#C9B882" }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                )}
                {/* Center text for donut */}
                <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
                  <span className="font-serif text-2xl text-cream-100">1.3k</span>
                  <span className="text-[8px] uppercase tracking-widest text-cream-200">Total</span>
                </div>
              </div>
            </Card>

            <Card className="col-span-1 lg:col-span-2 p-6 bg-[#161B0D]/80 border-gold-border/20 h-80 flex flex-col">
              <h3 className="uppercase tracking-widest text-[10px] text-cream-200 font-bold mb-4">Ingestion Volume</h3>
              <div className="flex-1 w-full h-full pointer-events-none">
                {mounted && (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={barData}>
                      <XAxis dataKey="name" stroke="#A09880" fontSize={10} tickLine={false} axisLine={false} />
                      <YAxis stroke="#A09880" fontSize={10} tickLine={false} axisLine={false} />
                      <Tooltip 
                        cursor={{fill: 'rgba(201,184,130,0.05)'}}
                        contentStyle={{ backgroundColor: "#161B0D", borderColor: "rgba(201,184,130,0.2)", color: "#EDE8D8" }} 
                        itemStyle={{ color: "#C9B882" }}
                      />
                      <Bar dataKey="tickets" fill="#8FA668" radius={[2, 2, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>
            </Card>
          </div>

          <Card className="p-0 bg-[#161B0D]/80 border-gold-border/20 overflow-hidden">
            <div className="p-6 border-b border-gold-border/20 flex justify-between items-center">
              <h3 className="uppercase tracking-widest text-[10px] text-cream-200 font-bold">Recent Escalations</h3>
              <a href="#" className="uppercase tracking-widest text-[10px] text-gold-500 hover:text-cream-100 transition-colors">View All Directory</a>
            </div>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr>
                  <th className="uppercase tracking-widest text-[10px] text-cream-200 font-bold p-4 pl-6 border-b border-gold-border/20">ID</th>
                  <th className="uppercase tracking-widest text-[10px] text-cream-200 font-bold p-4 border-b border-gold-border/20">Category</th>
                  <th className="uppercase tracking-widest text-[10px] text-cream-200 font-bold p-4 border-b border-gold-border/20">Location</th>
                  <th className="uppercase tracking-widest text-[10px] text-cream-200 font-bold p-4 border-b border-gold-border/20">Date</th>
                  <th className="uppercase tracking-widest text-[10px] text-cream-200 font-bold p-4 border-b border-gold-border/20">Department Status</th>
                </tr>
              </thead>
              <tbody>
                {mockComplaints.map((c, i) => (
                  <tr key={i} className="group hover:bg-olive-800/50 transition-colors border-b border-gold-border/10 last:border-0">
                    <td className="p-4 pl-6 font-mono text-xs text-gold-500">GRM-{c.id}</td>
                    <td className="p-4 font-sans text-sm">{c.type}</td>
                    <td className="p-4 font-sans text-sm text-cream-200 truncate max-w-[150px]">{c.loc}</td>
                    <td className="p-4 text-xs font-serif italic text-cream-200">{c.date}</td>
                    <td className="p-4 pr-6">
                      <select 
                        defaultValue={c.status}
                        className="bg-transparent border border-gold-border/50 text-cream-100 text-[10px] uppercase tracking-widest py-1 px-2 rounded focus:outline-none focus:border-gold-500 hover:bg-olive-800 transition-colors w-full cursor-pointer max-w-[140px]"
                      >
                        <option value="New">New Lead</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Escalated">Escalated</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

        </div>
      </div>
    </div>
  );
}

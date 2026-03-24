"use client";

import React, { use } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function TrackPage({ params }: PageProps) {
  const router = useRouter();
  // Unwrap the params properly for Next.js 15
  const resolvedParams = use(params);
  
  const stages = [
    { title: "Complaint Initialized", date: "24 Mar 2026, 09:15 AM", status: "completed" },
    { title: "AI Image Analyzed", date: "24 Mar 2026, 09:16 AM", status: "completed" },
    { title: "Duplicate Scan Cleared", date: "24 Mar 2026, 09:20 AM", status: "completed" },
    { title: "Routing to Dept. of Transportation", date: "24 Mar 2026, 09:25 AM", status: "current" },
    { title: "Field Inspection", date: "Pending", status: "pending" },
    { title: "Defect Rectified", date: "Pending", status: "pending" },
  ];

  return (
    <div className="min-h-screen p-8 md:p-24 bg-olive-900 flex justify-center relative overflow-hidden">
      
      {/* Background Watermark Faded */}
      <h1 className="absolute top-1/4 -right-20 rotate-90 text-[10vw] font-serif italic text-gold-500 opacity-5 pointer-events-none select-none tracking-tighter mix-blend-overlay">
        TRACKING
      </h1>

      <div className="w-full max-w-2xl z-10">
        <div className="mb-16">
          <Button variant="ghost" onClick={() => router.push("/dashboard")} className="mb-8 px-0 text-gold-500 hover:bg-transparent -ml-2">← Back to Dashboard</Button>
          <span className="uppercase tracking-widest text-[#A09880] text-[10px] font-bold block mb-4">Live Status</span>
          <h1 className="font-serif text-5xl md:text-6xl mb-4">Timeline</h1>
          <p className="font-mono text-gold-500 text-lg">REF: {resolvedParams.id}</p>
        </div>

        <div className="relative border-l border-gold-border ml-4 py-4 space-y-12">
          {stages.map((stage, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.15, duration: 0.8 }}
              className="relative pl-12"
            >
              {/* Node */}
              <div className={`absolute -left-[5px] top-1.5 w-[9px] h-[9px] rounded-full transition-all duration-1000 ${
                stage.status === 'completed' ? 'bg-gold-500' :
                stage.status === 'current' ? 'bg-warning shadow-[0_0_15px_rgba(196,136,58,0.8)] animate-pulse' :
                'bg-olive-800 border border-gold-border'
              }`} />

              <h3 className={`uppercase tracking-widest text-[10px] font-bold mb-1 ${
                stage.status === 'pending' ? 'text-cream-200' : 'text-cream-100'
              }`}>{stage.title}</h3>
              
              <p className={`font-serif italic text-sm ${
                stage.status === 'completed' ? 'text-gold-500' : 
                stage.status === 'current' ? 'text-warning' : 
                'text-olive-800' /* essentially hidden unless highlighted */
              }`}>
                {stage.date}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

    </div>
  );
}

"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const MapProvider = dynamic(() => import("../../components/MapProvider"), { ssr: false });

export default function MapPage() {
  const [displayMode, setDisplayMode] = useState<"markers" | "heatmap">("markers");
  
  // Dummy geotag data: [lat, lng, intensity]
  const mockGeotags: [number, number, number][] = [
    [40.7128, -74.0060, 0.8],
    [40.7138, -74.0070, 0.6],
    [40.7118, -74.0050, 0.9],
    [40.7148, -74.0080, 0.4],
    [40.7108, -74.0040, 1.0],
    [40.7200, -74.0100, 0.7],
  ];

  return (
    <div className="h-screen w-full relative bg-olive-900 border-[10px] border-olive-900">
      
      {/* Map Layer */}
      <MapProvider 
        center={[40.7128, -74.0060]} 
        zoom={13} 
        displayMode={displayMode}
        geotags={mockGeotags}
        className="w-full h-full grayscale-[0.8] invert-[0.9] hue-rotate-180 brightness-[0.7] contrast-150"
      />

      {/* Floating Filter Panel */}
      <div className="absolute top-8 left-8 z-[1000] w-full max-w-sm">
        <Card className="bg-olive-800/90 backdrop-blur-md border border-gold-500/50 p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-serif text-2xl italic text-gold-500">City Insights</h2>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <span className="uppercase tracking-widest text-[8px] text-cream-200">Live</span>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="uppercase tracking-widest text-[10px] text-cream-200 font-bold block mb-2">Issue Category</label>
              <select className="w-full bg-transparent border-b border-gold-border text-cream-100 pb-2 focus:outline-none focus:border-gold-500 appearance-none font-sans text-sm">
                <option value="all">All Infrastructure</option>
                <option value="pothole">Surface Damage</option>
                <option value="lighting">Street Lighting</option>
                <option value="water">Water/Drainage</option>
              </select>
            </div>

            <div>
              <label className="uppercase tracking-widest text-[10px] text-cream-200 font-bold block mb-2">Display Mode</label>
              <div className="flex border border-gold-border rounded p-1">
                <button 
                  onClick={() => setDisplayMode("markers")}
                  className={`flex-1 uppercase tracking-widest text-[10px] py-2 transition-colors rounded-sm ${displayMode === "markers" ? "bg-gold-500 text-olive-900 font-bold" : "text-cream-200 hover:text-gold-500"}`}
                >Markers</button>
                <button 
                  onClick={() => setDisplayMode("heatmap")}
                  className={`flex-1 uppercase tracking-widest text-[10px] py-2 transition-colors rounded-sm ${displayMode === "heatmap" ? "bg-gold-500 text-olive-900 font-bold" : "text-cream-200 hover:text-gold-500"}`}
                >Heatmap</button>
              </div>
            </div>

            <Button variant="secondary" className="w-full mt-4">Generate Report</Button>
          </div>
        </Card>
      </div>

      {/* Stats overlay bottom right */}
      <div className="absolute bottom-8 right-8 z-[1000] flex gap-4">
        <Card className="bg-olive-900 border border-gold-border px-6 py-4">
          <span className="uppercase tracking-widest text-[10px] text-cream-200 block">Active Nodes</span>
          <span className="font-serif text-3xl text-gold-500">1,204</span>
        </Card>
      </div>

    </div>
  );
}

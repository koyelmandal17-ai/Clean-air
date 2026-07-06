import React from 'react';
import {
  Map,
  Flame,
  CheckCircle2,
  Lock,
  ArrowLeft
} from 'lucide-react';
import { getPollutionData } from './LivePollution';
import { getDisplayNameFromCoords } from './LocationModal';

export default function LiveMapPage({ language, selectedLocation, onOpenLocationModal, onBack }) {
  const pollutionData = getPollutionData(selectedLocation);

  return (
    <section className="w-full py-12 bg-[#F8FAFC] px-4 md:px-8 min-h-[70vh]">
      <div className="max-w-[1440px] mx-auto space-y-6">
        
        {/* Header navigation bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <div className="flex items-center space-x-3 text-left">
            <button
              onClick={onBack}
              className="p-2 bg-white border border-slate-200 hover:border-slate-350 hover:bg-slate-50 text-slate-600 rounded-lg shadow-sm hover:shadow transition cursor-pointer"
              title="Back to Dashboard"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h2 className="text-[28px] font-bold text-slate-900 tracking-tight flex items-center gap-2">
                <Map className="w-7 h-7 text-blue-600" />
                <span>{language === 'EN' ? 'Live Pollution Map' : 'लाइव प्रदूषण नक्शा'}</span>
              </h2>
              <p className="text-[14.5px] text-slate-500 font-medium">
                {language === 'EN' ? 'Interactive spatial telemetry and localized incidents.' : 'इंटरएक्टिव स्थानिक टेलीमेट्री और स्थानीयकृत घटनाएं।'}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3 self-start md:self-center">
            <button
              onClick={onOpenLocationModal}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-white border border-slate-200 hover:border-slate-350 hover:bg-slate-50 rounded-full text-[13.5px] font-bold text-slate-700 shadow-sm hover:shadow transition cursor-pointer"
            >
              <span>📍</span>
              <span>
                {selectedLocation
                  ? (selectedLocation.displayName || getDisplayNameFromCoords(selectedLocation.latitude, selectedLocation.longitude))
                  : (language === 'EN' ? 'Set Location' : 'स्थान निर्धारित करें')}
              </span>
              <span className="text-slate-400 text-xs ml-1">✏️</span>
            </button>
          </div>
        </div>

        {/* Content Area */}
        {!selectedLocation ? (
          /* Locked placeholder */
          <div className="bg-white rounded-[20px] border border-slate-200 shadow-sm p-12 text-center flex flex-col items-center justify-center space-y-6 min-h-[350px]">
            <div className="w-16 h-16 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 shadow-sm">
              <Lock className="w-7 h-7 text-slate-400 animate-pulse" />
            </div>
            <h3 className="text-xl font-bold text-slate-800">Awaiting Location Selection</h3>
            <p className="text-[14.5px] text-slate-500 max-w-md font-medium leading-relaxed">
              Live GIS dispersion scans and nearby active violation hotspots list require your location. Please configure your location above to activate map telemetry.
            </p>
            <button
              onClick={onOpenLocationModal}
              className="text-[13.5px] font-bold text-white bg-[#15803D] hover:bg-[#166534] px-5 py-2.5 rounded-lg shadow-sm hover:shadow transition-colors cursor-pointer"
            >
              📍 Set Live Location
            </button>
          </div>
        ) : (
          /* Live page details */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Map Column (Spans 2 columns on desktop) */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4 text-left">
              <div className="space-y-1">
                <h3 className="text-[18px] font-bold text-slate-800 flex items-center space-x-1.5">
                  <Map className="w-5 h-5 text-blue-600" />
                  <span>Interactive Telemetry Scan</span>
                </h3>
                <p className="text-[12.5px] text-slate-400 font-medium">Real-time localized particulate breaches and sensor grids.</p>
              </div>

              {/* Interactive SVG Radar Map */}
              <div className="h-96 bg-slate-900 border border-slate-850 rounded-xl relative overflow-hidden flex items-center justify-center shadow-inner">
                <div className="absolute inset-0 bg-[radial-gradient(circle,_#334155_1px,_transparent_1px)] bg-[size:20px_20px] opacity-40"></div>

                {/* Rotating scanner swept line */}
                <div className="absolute w-full h-full border-r border-[#15803D]/10 origin-center animate-spin" style={{ animationDuration: '8s' }}></div>

                {/* Concentric circles */}
                <div className="absolute w-36 h-36 rounded-full border border-slate-800 opacity-50"></div>
                <div className="absolute w-64 h-64 rounded-full border border-slate-800 opacity-35"></div>
                <div className="absolute w-96 h-96 rounded-full border border-slate-800 opacity-20"></div>

                {/* Center Node */}
                <div className="absolute flex flex-col items-center z-10">
                  <span className="relative flex h-3.5 w-3.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-blue-500"></span>
                  </span>
                  <span className="text-[10px] bg-slate-950/95 text-white px-2.5 py-0.5 rounded border border-slate-700 font-extrabold mt-1.5 shadow-md">
                    Detected Center
                  </span>
                </div>

                {/* Hotspots plotted */}
                {pollutionData.nearbyHotspots.map((hs, index) => {
                  const positions = [
                    { top: '25%', left: '30%', color: 'bg-[#EF4444]' },
                    { top: '65%', left: '70%', color: 'bg-[#F97316]' },
                    { top: '40%', left: '75%', color: 'bg-[#22C55E]' },
                  ];
                  const pos = positions[index % positions.length];
                  return (
                    <div key={index} className="absolute flex flex-col items-center" style={{ top: pos.top, left: pos.left }}>
                      <span className="relative flex h-3 w-3">
                        <span className={`animate-pulse absolute inline-flex h-full w-full rounded-full ${pos.color} opacity-75`}></span>
                        <span className={`relative inline-flex rounded-full h-3 w-3 ${pos.color}`}></span>
                      </span>
                      <span className="text-[10px] bg-slate-950/80 text-slate-350 px-1.5 py-0.5 border border-slate-800 rounded font-bold mt-1 shadow-sm">
                        {hs.id} ({hs.distance})
                      </span>
                    </div>
                  );
                })}

                <div className="absolute bottom-3 left-4 text-[10px] text-slate-500 font-mono">
                  Coordinates: {selectedLocation.latitude}°N, {selectedLocation.longitude}°E
                </div>
              </div>

              <div className="flex justify-between items-center text-[12.5px] text-slate-400 font-medium">
                <span>GIS Layer: Temporal Aerosol Optical Depth</span>
                <span className="text-emerald-600 font-bold flex items-center space-x-1.5">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
                  <span>Live Satellite Feed</span>
                </span>
              </div>
            </div>

            {/* Hotspots Panel (Spans 1 column on desktop) */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4 text-left flex flex-col justify-between">
              <div className="space-y-4">
                <div className="space-y-1">
                  <h3 className="text-[18px] font-bold text-slate-800 flex items-center space-x-1.5">
                    <Flame className="w-5 h-5 text-red-500" />
                    <span>Nearby Hotspots</span>
                  </h3>
                  <p className="text-[12.5px] text-slate-400 font-medium">Municipal code violations inside 5.0 km radius.</p>
                </div>

                <div className="space-y-3.5 overflow-y-auto max-h-[380px]">
                  {pollutionData.nearbyHotspots.map((hs, idx) => (
                    <div key={idx} className="border border-slate-150 rounded-xl p-3.5 bg-slate-50/50 hover:bg-slate-50 transition-colors flex flex-col space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-mono font-bold text-[12.5px] text-slate-450">{hs.id}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${hs.color}`}>
                          {hs.severity}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 text-[14.5px]">{hs.type}</h4>
                        <span className="text-[12px] text-slate-450 font-medium">Distance: {hs.distance}</span>
                      </div>
                      <div className="pt-1.5 border-t border-slate-200/60 flex items-center space-x-1.5 text-[12px] text-slate-550">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping"></span>
                        <span>{hs.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 text-[12px] text-slate-450 text-center font-medium">
                Last checked: Just Now (IST)
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}

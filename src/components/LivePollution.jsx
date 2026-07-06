import React, { useState, useEffect } from 'react';
import {
  Wind,
  Thermometer,
  Droplets,
  Flame,
  CheckCircle2,
  Activity,
  Clock,
  Lock,
  RefreshCw,
  Loader2
} from 'lucide-react';
import { getDisplayNameFromCoords } from './LocationModal';

// Simulated location-specific database
export const locationDatabase = {
  // Bidhannagar (West Bengal)
  '22.5726,88.3639': {
    aqi: 156,
    temp: 32,
    humidity: 65,
    windSpeed: 14,
    windDir: 'Dir: East-Southeast',
    activeHotspots: 24,
    resolvedToday: 18,
    slaTarget: '85.0%',
    slaCurrent: '78.4%',
    trendData: [
      { label: '08:00 AM', aqi: 142, temp: '30°C', wind: '12 km/h' },
      { label: '11:00 AM', aqi: 148, temp: '33°C', wind: '15 km/h' },
      { label: '02:00 PM', aqi: 156, temp: '34°C', wind: '18 km/h' },
      { label: '05:00 PM', aqi: 168, temp: '32°C', wind: '14 km/h' },
      { label: '08:00 PM', aqi: 185, temp: '29°C', wind: '10 km/h' },
      { label: '11:00 PM', aqi: 195, temp: '27°C', wind: '9 km/h' },
      { label: '02:00 AM', aqi: 180, temp: '25°C', wind: '8 km/h' },
      { label: '05:00 AM', aqi: 152, temp: '24°C', wind: '11 km/h' },
    ],
    predictions: [
      { day: 'Tomorrow', aqi: 142, category: 'Moderate', desc: 'Slight dispersion due to breeze.' },
      { day: 'Tuesday', aqi: 130, category: 'Moderate', desc: 'Showers expected to clear air.' },
      { day: 'Wednesday', aqi: 165, category: 'Poor', desc: 'Calm winds may pool emissions.' }
    ],
    nearbyHotspots: [
      { id: 'HOT-101', type: 'Construction Dust', distance: '0.8 km', status: 'Enforcement Sent', severity: 'High', color: 'text-orange-600 bg-orange-50 border-orange-200' },
      { id: 'HOT-102', type: 'Garbage Burning', distance: '1.4 km', status: 'Wet Suppression Active', severity: 'Critical', color: 'text-red-600 bg-red-50 border-red-200 text-[#DC2626]' },
      { id: 'HOT-103', type: 'Industrial Plume', distance: '3.2 km', status: 'Resolved', severity: 'Moderate', color: 'text-green-600 bg-green-50 border-green-200' }
    ]
  },
  // Pune (Maharashtra)
  '18.5596,73.8062': {
    aqi: 72,
    temp: 28,
    humidity: 55,
    windSpeed: 16,
    windDir: 'Dir: West-Northwest',
    activeHotspots: 6,
    resolvedToday: 14,
    slaTarget: '90.0%',
    slaCurrent: '92.5%',
    trendData: [
      { label: '08:00 AM', aqi: 52, temp: '25°C', wind: '12 km/h' },
      { label: '11:00 AM', aqi: 60, temp: '28°C', wind: '14 km/h' },
      { label: '02:00 PM', aqi: 72, temp: '30°C', wind: '16 km/h' },
      { label: '05:00 PM', aqi: 68, temp: '29°C', wind: '15 km/h' },
      { label: '08:00 PM', aqi: 75, temp: '26°C', wind: '11 km/h' },
      { label: '11:00 PM', aqi: 80, temp: '24°C', wind: '9 km/h' },
      { label: '02:00 AM', aqi: 65, temp: '23°C', wind: '8 km/h' },
      { label: '05:00 AM', aqi: 55, temp: '22°C', wind: '10 km/h' },
    ],
    predictions: [
      { day: 'Tomorrow', aqi: 68, category: 'Moderate', desc: 'Stable atmospheric conditions.' },
      { day: 'Tuesday', aqi: 50, category: 'Good', desc: 'Favorable winds dispersing particulates.' },
      { day: 'Wednesday', aqi: 78, category: 'Moderate', desc: 'Mild dust accumulation expected.' }
    ],
    nearbyHotspots: [
      { id: 'HOT-201', type: 'Construction Dust', distance: '1.8 km', status: 'Water Sprinkled', severity: 'Moderate', color: 'text-green-600 bg-green-50 border-green-200' },
      { id: 'HOT-202', type: 'Garbage Burning', distance: '4.1 km', status: 'Investigating', severity: 'High', color: 'text-orange-600 bg-orange-50 border-orange-200' }
    ]
  },
  // New Delhi (Delhi)
  '28.6304,77.2177': {
    aqi: 245,
    temp: 36,
    humidity: 45,
    windSpeed: 8,
    windDir: 'Dir: Calm / Variable',
    activeHotspots: 48,
    resolvedToday: 32,
    slaTarget: '80.0%',
    slaCurrent: '74.2%',
    trendData: [
      { label: '08:00 AM', aqi: 210, temp: '32°C', wind: '6 km/h' },
      { label: '11:00 AM', aqi: 230, temp: '35°C', wind: '8 km/h' },
      { label: '02:00 PM', aqi: 245, temp: '37°C', wind: '8 km/h' },
      { label: '05:00 PM', aqi: 260, temp: '36°C', wind: '7 km/h' },
      { label: '08:00 PM', aqi: 285, temp: '33°C', wind: '5 km/h' },
      { label: '11:00 PM', aqi: 298, temp: '30°C', wind: '4 km/h' },
      { label: '02:00 AM', aqi: 280, temp: '28°C', wind: '5 km/h' },
      { label: '05:00 AM', aqi: 235, temp: '27°C', wind: '6 km/h' },
    ],
    predictions: [
      { day: 'Tomorrow', aqi: 260, category: 'Very Poor', desc: 'No wind dispersion. Particulates stagnant.' },
      { day: 'Tuesday', aqi: 280, category: 'Very Poor', desc: 'Severe accumulation, heat dome effect.' },
      { day: 'Wednesday', aqi: 220, category: 'Very Poor', desc: 'Slight breeze may offer minor relief.' }
    ],
    nearbyHotspots: [
      { id: 'HOT-301', type: 'Garbage Burning', distance: '0.5 km', status: 'Enforcement Sent', severity: 'Critical', color: 'text-red-600 bg-red-50 border-red-200 text-[#DC2626]' },
      { id: 'HOT-302', type: 'Construction Dust', distance: '1.1 km', status: 'Fine Issued', severity: 'High', color: 'text-orange-600 bg-orange-50 border-orange-200' },
      { id: 'HOT-303', type: 'Industrial Plume', distance: '2.5 km', status: 'Auditing Stack', severity: 'Severe', color: 'text-purple-600 bg-purple-50 border-purple-250 text-[#7E22CE]' }
    ]
  },
  // Bangalore Urban (Karnataka)
  '12.9784,77.6408': {
    aqi: 48,
    temp: 26,
    humidity: 70,
    windSpeed: 18,
    windDir: 'Dir: West',
    activeHotspots: 3,
    resolvedToday: 9,
    slaTarget: '95.0%',
    slaCurrent: '96.8%',
    trendData: [
      { label: '08:00 AM', aqi: 35, temp: '22°C', wind: '15 km/h' },
      { label: '11:00 AM', aqi: 42, temp: '25°C', wind: '18 km/h' },
      { label: '02:00 PM', aqi: 48, temp: '26°C', wind: '20 km/h' },
      { label: '05:00 PM', aqi: 45, temp: '25°C', wind: '18 km/h' },
      { label: '08:00 PM', aqi: 50, temp: '23°C', wind: '14 km/h' },
      { label: '11:00 PM', aqi: 52, temp: '22°C', wind: '11 km/h' },
      { label: '02:00 AM', aqi: 45, temp: '21°C', wind: '10 km/h' },
      { label: '05:00 AM', aqi: 38, temp: '20°C', wind: '12 km/h' },
    ],
    predictions: [
      { day: 'Tomorrow', aqi: 45, category: 'Good', desc: 'Continued strong winds from coast.' },
      { day: 'Tuesday', aqi: 52, category: 'Moderate', desc: 'Mild traffic exhaust pooling in valleys.' },
      { day: 'Wednesday', aqi: 38, category: 'Good', desc: 'Excellent dispersion under rainfall.' }
    ],
    nearbyHotspots: [
      { id: 'HOT-401', type: 'Construction Dust', distance: '2.5 km', status: 'Water Sprinkled', severity: 'Moderate', color: 'text-green-600 bg-green-50 border-green-200' }
    ]
  }
};

export const getPollutionData = (location) => {
  if (!location) return null;
  const key = `${parseFloat(location.latitude).toFixed(4)},${parseFloat(location.longitude).toFixed(4)}`;
  if (locationDatabase[key]) {
    return locationDatabase[key];
  }

  // Deterministic fallback data generator based on coordinates
  const lat = parseFloat(location.latitude) || 28.6273;
  const lng = parseFloat(location.longitude) || 77.3725;
  const seed = Math.abs(Math.sin(lat) * Math.cos(lng));

  const aqi = Math.floor(seed * 220) + 45; // 45 - 265
  const temp = Math.floor(seed * 12) + 22; // 22 - 34
  const humidity = Math.floor(seed * 35) + 45; // 45 - 80
  const windSpeed = Math.floor(seed * 15) + 6; // 6 - 21
  const activeHotspots = Math.floor(seed * 22) + 3;
  const resolvedToday = Math.floor(seed * 18) + 2;

  const trendData = [
    { label: '08:00 AM', aqi: Math.max(10, aqi - 15), temp: `${temp - 2}°C`, wind: `${windSpeed - 1} km/h` },
    { label: '11:00 AM', aqi: Math.max(10, aqi - 8), temp: `${temp}°C`, wind: `${windSpeed} km/h` },
    { label: '02:00 PM', aqi: aqi, temp: `${temp + 1}°C`, wind: `${windSpeed + 2} km/h` },
    { label: '05:00 PM', aqi: Math.max(10, aqi + 10), temp: `${temp}°C`, wind: `${windSpeed} km/h` },
    { label: '08:00 PM', aqi: Math.max(10, aqi + 25), temp: `${temp - 3}°C`, wind: `${windSpeed - 2} km/h` },
    { label: '11:00 PM', aqi: Math.max(10, aqi + 35), temp: `${temp - 4}°C`, wind: `${windSpeed - 3} km/h` },
    { label: '02:00 AM', aqi: Math.max(10, aqi + 20), temp: `${temp - 6}°C`, wind: `${windSpeed - 4} km/h` },
    { label: '05:00 AM', aqi: Math.max(10, aqi - 5), temp: `${temp - 6}°C`, wind: `${windSpeed - 2} km/h` },
  ];

  const getCategory = (v) => {
    if (v <= 50) return 'Good';
    if (v <= 100) return 'Moderate';
    if (v <= 200) return 'Poor';
    if (v <= 300) return 'Very Poor';
    return 'Severe';
  };

  const predictions = [
    { day: 'Tomorrow', aqi: Math.max(10, aqi - 12), category: getCategory(Math.max(10, aqi - 12)), desc: 'Clearing expected due to wind patterns.' },
    { day: 'Tuesday', aqi: Math.max(10, aqi + 8), category: getCategory(Math.max(10, aqi + 8)), desc: 'Slight accumulation under calm atmospheric conditions.' },
    { day: 'Wednesday', aqi: Math.max(10, aqi - 5), category: getCategory(Math.max(10, aqi - 5)), desc: 'Favorable winds continuing to support dispersion.' }
  ];

  const nearbyHotspots = [
    { id: 'HOT-GPS-1', type: 'Construction Dust', distance: '1.2 km', status: 'Team Dispatched', severity: aqi > 150 ? 'Critical' : 'Moderate', color: aqi > 150 ? 'text-red-600 bg-red-50 border-red-200 text-[#DC2626]' : 'text-green-600 bg-green-50 border-green-200' },
    { id: 'HOT-GPS-2', type: 'Garbage Burning', distance: '2.5 km', status: 'Auditing Incident', severity: aqi > 100 ? 'High' : 'Moderate', color: aqi > 100 ? 'text-orange-600 bg-orange-50 border-orange-200' : 'text-green-600 bg-green-50 border-green-200' }
  ];

  return {
    aqi,
    temp,
    humidity,
    windSpeed,
    windDir: 'Dir: Northwest',
    activeHotspots,
    resolvedToday,
    slaTarget: '85.0%',
    slaCurrent: '81.2%',
    trendData,
    predictions,
    nearbyHotspots
  };
};

export default function LivePollution({ language, selectedLocation, isLocationLoading = false, onOpenLocationModal }) {
  const [timeframe, setTimeframe] = useState('7d');
  const [hoveredPoint, setHoveredPoint] = useState(null);

  const [displayedLocation, setDisplayedLocation] = useState(null);

  useEffect(() => {
    if (!selectedLocation) {
      setDisplayedLocation(null);
      return;
    }
    if (!isLocationLoading) {
      setDisplayedLocation(selectedLocation);
    }
  }, [selectedLocation, isLocationLoading]);

  // Base chart trend details template
  const chartData = {
    '7d': [
      { label: 'Monday', aqi: 135, temp: '31°C', wind: '14 km/h' },
      { label: 'Tuesday', aqi: 148, temp: '32°C', wind: '12 km/h' },
      { label: 'Wednesday', aqi: 172, temp: '33°C', wind: '11 km/h' },
      { label: 'Thursday', aqi: 185, temp: '34°C', wind: '15 km/h' },
      { label: 'Friday', aqi: 156, temp: '32°C', wind: '14 km/h' },
      { label: 'Saturday', aqi: 125, temp: '30°C', wind: '13 km/h' },
      { label: 'Sunday', aqi: 110, temp: '29°C', wind: '16 km/h' },
    ],
    '30d': [
      { label: 'Week 1', aqi: 188, temp: '34°C', wind: '12 km/h' },
      { label: 'Week 2', aqi: 165, temp: '33°C', wind: '13 km/h' },
      { label: 'Week 3', aqi: 152, temp: '31°C', wind: '15 km/h' },
      { label: 'Week 4', aqi: 138, temp: '30°C', wind: '14 km/h' },
    ]
  };

  const pollutionData = getPollutionData(displayedLocation || selectedLocation);
  const currentAqi = pollutionData ? pollutionData.aqi : 156;

  // Scale chart data based on dynamic AQI values
  const getScaledTrendData = (tf, baseAqi) => {
    const factor = baseAqi / 156;
    const baseTrend = chartData[tf] || chartData['7d'];
    return baseTrend.map(pt => ({
      ...pt,
      aqi: Math.max(10, Math.floor(pt.aqi * factor))
    }));
  };

  const activePoints = (displayedLocation || selectedLocation)
    ? getScaledTrendData(timeframe, currentAqi)
    : chartData[timeframe];

  const maxAqi = 350; // Max scale for SVG height calculations

  const getCoordinates = (points, width, height) => {
    const paddingX = 60;
    const paddingY = 30;
    const chartWidth = width - paddingX * 2;
    const chartHeight = height - paddingY * 2;

    return points.map((point, index) => {
      const x = paddingX + (index / (points.length - 1)) * chartWidth;
      const y = height - paddingY - (point.aqi / maxAqi) * chartHeight;
      return { x, y, ...point };
    });
  };

  const svgWidth = 800;
  const svgHeight = 240;
  const coordinates = getCoordinates(activePoints, svgWidth, svgHeight);

  let linePath = '';
  let areaPath = '';
  if (coordinates.length > 0) {
    linePath = `M ${coordinates[0].x} ${coordinates[0].y} ` +
      coordinates.slice(1).map(p => `L ${p.x} ${p.y}`).join(' ');

    areaPath = `${linePath} L ${coordinates[coordinates.length - 1].x} ${svgHeight - 30} L ${coordinates[0].x} ${svgHeight - 30} Z`;
  }

  const getAqiCategory = (val) => {
    if (val <= 50) return { name: 'Good', bg: 'bg-[#22C55E]', text: 'text-white', hex: '#22C55E' };
    if (val <= 100) return { name: 'Moderate', bg: 'bg-[#EAB308]', text: 'text-slate-900', hex: '#EAB308' };
    if (val <= 200) return { name: 'Poor', bg: 'bg-[#F97316]', text: 'text-white', hex: '#F97316' };
    if (val <= 300) return { name: 'Very Poor', bg: 'bg-[#EF4444]', text: 'text-white', hex: '#EF4444' };
    return { name: 'Severe', bg: 'bg-[#7E22CE]', text: 'text-white', hex: '#7E22CE' };
  };

  const currentAqiMeta = getAqiCategory(currentAqi);

  return (
    <section id="map" className="w-full py-12 bg-[#F8FAFC] px-4 md:px-8 border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto space-y-6">

        {/* Title */}
        <div className="text-left flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-[32px] md:text-[36px] font-bold text-slate-900 tracking-tight">
                {language === 'EN' ? 'Live Pollution Status' : 'लाइव प्रदूषण स्थिति'}
              </h2>
              <button
                onClick={onOpenLocationModal}
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-white border border-slate-200 hover:border-slate-350 hover:bg-slate-50 rounded-full text-[13.5px] font-bold text-slate-700 shadow-sm hover:shadow transition-all duration-150 cursor-pointer"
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
            <p className="text-[16px] text-slate-500 mt-1 font-medium">
              {language === 'EN'
                ? 'Real-time telemetry gathered from municipal sensors and satellite scans.'
                : 'नगरपालिका सेंसर और उपग्रह स्कैन से एकत्र किया गया वास्तविक समय टेलीमेट्री डेटा।'}
            </p>
          </div>
        </div>

        {/* TELEMETRY & VISUALIZATION DASHBOARD PANEL */}
        {!selectedLocation ? (
          /* Empty placeholder locked state */
          <div className="bg-white rounded-[20px] border border-slate-200 shadow-sm p-12 text-center flex flex-col items-center justify-center space-y-6 min-h-[300px]">
            <div className="w-16 h-16 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 shadow-sm">
              <Lock className="w-7 h-7 text-slate-400 animate-pulse" />
            </div>
            <h3 className="text-xl font-bold text-slate-800">Awaiting Location Selection</h3>
            <p className="text-[14.5px] text-slate-500 max-w-md font-medium leading-relaxed">
              Hyperlocal telemetry monitoring, GIS dispersion scans, AQI prediction models, and active local hotspots list require your location. Please configure your location using the location chip beside the header to activate real-time telemetry.
            </p>
            <button
              onClick={onOpenLocationModal}
              className="text-[13.5px] font-bold text-white bg-[#15803D] hover:bg-[#166534] px-5 py-2.5 rounded-lg shadow-sm hover:shadow transition-colors cursor-pointer"
            >
              📍 Set Live Location
            </button>
          </div>
        ) : (
          /* Active telemetry components */
          <div className="relative overflow-hidden bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8 space-y-8 animate-fade-in-up">

            {/* Loading animation overlay */}
            {isLocationLoading && (
              <div className="absolute inset-0 bg-white/75 backdrop-blur-sm flex flex-col items-center justify-center space-y-2 z-30 transition-all duration-300">
                <Loader2 className="w-8 h-8 text-emerald-600 animate-spin" />
                <span className="text-sm font-semibold text-slate-650 tracking-wider">Syncing Telemetry...</span>
              </div>
            )}

            {/* Top Grid of 6 Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">

              {/* Metric 1: Current AQI */}
              <div className="border border-slate-150 rounded-xl p-4 flex flex-col justify-between text-left">
                <span className="text-[13px] text-slate-500 font-bold uppercase tracking-wider">Current AQI</span>
                <div className="mt-2 flex items-baseline space-x-2">
                  <span className="text-3xl font-extrabold text-slate-900">{pollutionData.aqi}</span>
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${currentAqiMeta.bg} ${currentAqiMeta.text}`}>
                    {currentAqiMeta.name}
                  </span>
                </div>
                <span className="text-[11px] text-slate-400 mt-1 flex items-center space-x-1 font-semibold">
                  <Clock className="w-3.5 h-3.5 text-slate-300" />
                  <span>Updated Just Now</span>
                </span>
              </div>

              {/* Metric 2: Temperature */}
              <div className="border border-slate-150 rounded-xl p-4 flex flex-col justify-between text-left">
                <span className="text-[13px] text-slate-500 font-bold uppercase tracking-wider">Temperature</span>
                <div className="mt-2 flex items-center space-x-2">
                  <Thermometer className="w-6 h-6 text-amber-500" />
                  <span className="text-3xl font-extrabold text-slate-900">{pollutionData.temp}°C</span>
                </div>
                <span className="text-[11px] text-slate-400 mt-1 font-semibold">RealFeel {pollutionData.temp + 3}°C</span>
              </div>

              {/* Metric 3: Humidity */}
              <div className="border border-slate-150 rounded-xl p-4 flex flex-col justify-between text-left">
                <span className="text-[13px] text-slate-500 font-bold uppercase tracking-wider">Humidity</span>
                <div className="mt-2 flex items-center space-x-2">
                  <Droplets className="w-6 h-6 text-blue-500" />
                  <span className="text-3xl font-extrabold text-slate-900">{pollutionData.humidity}%</span>
                </div>
                <span className="text-[11px] text-slate-400 mt-1 font-semibold">Dew Point {Math.round(pollutionData.humidity / 3)}°C</span>
              </div>

              {/* Metric 4: Wind Speed */}
              <div className="border border-slate-150 rounded-xl p-4 flex flex-col justify-between text-left">
                <span className="text-[13px] text-slate-500 font-bold uppercase tracking-wider">Wind Speed</span>
                <div className="mt-2 flex items-center space-x-2">
                  <Wind className="w-6 h-6 text-[#15803D]" />
                  <span className="text-3xl font-extrabold text-slate-900">
                    {pollutionData.windSpeed} <span className="text-[14px] font-semibold text-slate-500">km/h</span>
                  </span>
                </div>
                <span className="text-[11px] text-slate-400 mt-1 font-semibold">{pollutionData.windDir}</span>
              </div>

              {/* Metric 5: Active Hotspots */}
              <div className="border border-slate-150 rounded-xl p-4 flex flex-col justify-between text-left bg-red-50/20 border-red-100">
                <span className="text-[13px] text-red-700 font-bold uppercase tracking-wider flex items-center space-x-1">
                  <Flame className="w-4 h-4 text-red-500" />
                  <span>Active Hotspots</span>
                </span>
                <div className="mt-2">
                  <span className="text-3xl font-extrabold text-slate-900">{pollutionData.activeHotspots}</span>
                </div>
                <span className="text-[11px] text-red-600 font-semibold mt-1">Requires audit</span>
              </div>

              {/* Metric 6: Resolved Today */}
              <div className="border border-slate-150 rounded-xl p-4 flex flex-col justify-between text-left bg-emerald-50/20 border-emerald-100">
                <span className="text-[13px] text-[#15803D] font-bold uppercase tracking-wider flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-[#15803D]" />
                  <span>Resolved Today</span>
                </span>
                <div className="mt-2">
                  <span className="text-3xl font-extrabold text-slate-900">{pollutionData.resolvedToday}</span>
                </div>
                <span className="text-[11px] text-[#15803D] font-bold mt-1">100% SLA Met</span>
              </div>

            </div>

            {/* Bottom Area: Chart and Filters */}
            <div className="pt-6 border-t border-slate-200 space-y-6">

              {/* Header: Trend Filters & Legend */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0">
                <div className="flex items-center space-x-2 text-slate-800 font-extrabold text-[16px]">
                  <Activity className="w-5 h-5 text-blue-600" />
                  <span>AQI Trend Analysis</span>
                </div>

                {/* Timeframe selector tabs */}
                <div className="flex items-center space-x-1.5 bg-slate-100 p-1 rounded-lg border border-slate-200">
                  <button
                    onClick={() => { setTimeframe('7d'); setHoveredPoint(null); }}
                    className={`text-[13px] font-semibold px-3 py-1.5 rounded-md transition cursor-pointer ${timeframe === '7d' ? 'bg-white text-[#15803D] shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                  >
                    7 Days
                  </button>
                  <button
                    onClick={() => { setTimeframe('30d'); setHoveredPoint(null); }}
                    className={`text-[13px] font-semibold px-3 py-1.5 rounded-md transition cursor-pointer ${timeframe === '30d' ? 'bg-white text-[#15803D] shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                  >
                    30 Days
                  </button>
                </div>
              </div>

              {/* SVG Chart Visualizer */}
              <div className="w-full overflow-x-auto relative">
                <div className="min-w-[650px] relative">

                  {/* Y-Axis guide levels */}
                  <div className="absolute left-16 right-4 top-[30px] border-b border-dashed border-slate-200 text-slate-400 text-[10px] text-right pr-2 select-none h-0">
                    <span className="absolute left-[-52px] top-[-6px]">300 - Severe</span>
                  </div>
                  <div className="absolute left-16 right-4 top-[85px] border-b border-dashed border-slate-200 text-slate-400 text-[10px] text-right pr-2 select-none h-0">
                    <span className="absolute left-[-52px] top-[-6px]">200 - V. Poor</span>
                  </div>
                  <div className="absolute left-16 right-4 top-[140px] border-b border-dashed border-slate-200 text-slate-400 text-[10px] text-right pr-2 select-none h-0">
                    <span className="absolute left-[-52px] top-[-6px]">100 - Moderate</span>
                  </div>
                  <div className="absolute left-16 right-4 top-[195px] border-b border-dashed border-slate-200 text-slate-400 text-[10px] text-right pr-2 select-none h-0">
                    <span className="absolute left-[-52px] top-[-6px]">50 - Good</span>
                  </div>

                  <svg className="w-full h-[240px] z-10 relative overflow-visible" viewBox={`0 0 ${svgWidth} ${svgHeight}`}>
                    <defs>
                      <linearGradient id="chartAreaGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.00" />
                      </linearGradient>
                    </defs>

                    {/* Area fill */}
                    {areaPath && <path d={areaPath} fill="url(#chartAreaGradient)" />}

                    {/* Main line path */}
                    {linePath && (
                      <path
                        d={linePath}
                        fill="none"
                        stroke="#2563EB"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    )}

                    {/* Interactive Nodes */}
                    {coordinates.map((p, index) => {
                      const colorMeta = getAqiCategory(p.aqi);
                      const isHovered = hoveredPoint && hoveredPoint.index === index;
                      return (
                        <g key={index} className="cursor-pointer">
                          <circle
                            cx={p.x}
                            cy={p.y}
                            r="16"
                            fill="transparent"
                            onMouseEnter={() => setHoveredPoint({ ...p, index, hex: colorMeta.hex, cat: colorMeta.name })}
                            onMouseLeave={() => setHoveredPoint(null)}
                          />
                          <circle
                            cx={p.x}
                            cy={p.y}
                            r={isHovered ? '9' : '5'}
                            fill={colorMeta.hex}
                            className="transition-all duration-150"
                            opacity={isHovered ? '0.3' : '0.1'}
                          />
                          <circle
                            cx={p.x}
                            cy={p.y}
                            r={isHovered ? '5' : '4'}
                            fill="white"
                            stroke={colorMeta.hex}
                            strokeWidth={isHovered ? '3.5' : '2.5'}
                            className="transition-all duration-150"
                          />
                          <text
                            x={p.x}
                            y={svgHeight - 8}
                            textAnchor="middle"
                            fill="#6B7280"
                            fontSize="11"
                            fontWeight="600"
                          >
                            {p.label}
                          </text>
                        </g>
                      );
                    })}
                  </svg>

                  {/* Floating tooltip */}
                  {hoveredPoint && (
                    <div
                      className="absolute bg-slate-900 text-white rounded-lg p-2.5 shadow-xl border border-slate-700 pointer-events-none z-20 flex flex-col space-y-0.5 text-left text-[11px] min-w-[120px] transition-all duration-100"
                      style={{
                        left: `${(hoveredPoint.x / svgWidth) * 100}%`,
                        top: `${hoveredPoint.y - 65}px`,
                        transform: 'translateX(-50%)'
                      }}
                    >
                      <div className="font-bold border-b border-slate-800 pb-1 flex justify-between items-center space-x-2">
                        <span className="text-slate-300">{hoveredPoint.label}</span>
                        <span className="px-1.5 py-0.2 rounded font-extrabold" style={{ color: hoveredPoint.hex }}>
                          AQI {hoveredPoint.aqi}
                        </span>
                      </div>
                      <div className="pt-1 flex flex-col space-y-0.5 text-slate-400">
                        <span>Status: <strong style={{ color: hoveredPoint.hex }}>{hoveredPoint.cat}</strong></span>
                        <span>Temp: <strong>{hoveredPoint.temp}</strong></span>
                        <span>Wind: <strong>{hoveredPoint.wind}</strong></span>
                      </div>
                    </div>
                  )}

                </div>
              </div>

              {/* Bottom info */}
              <div className="flex justify-between items-center text-[12px] text-slate-400 font-medium pt-2 border-t border-slate-100">
                <span className="flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                  <span>Automatic telemetry sync active</span>
                </span>
                <span>Last evaluated: Just Now (IST)</span>
              </div>

            </div>

          </div>
        )}

      </div>
    </section>
  );
}

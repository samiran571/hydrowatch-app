import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { useApp } from '../context/AppContext';
import { Station, Severity } from '../types';
import { MapPin, Filter, Layers, Navigation, Eye } from 'lucide-react';

export const GISMap: React.FC = () => {
  const { stations, selectedStationId, setSelectedStationId, setActiveTab } = useApp();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<{ [id: string]: L.Marker }>({});

  const [filter, setFilter] = useState<'ALL' | 'NORMAL' | 'WARNING' | 'CRITICAL' | 'OFFLINE' | 'MAINTENANCE'>('ALL');

  const filteredStations = stations.filter(st => {
    if (filter === 'NORMAL') return st.ai_status === 'NORMAL';
    if (filter === 'WARNING') return st.ai_status === 'WARNING';
    if (filter === 'CRITICAL') return st.ai_status === 'CRITICAL' || st.ai_status === 'HIGH';
    if (filter === 'OFFLINE') return st.communication_status === 'OFFLINE';
    if (filter === 'MAINTENANCE') return st.maintenance_recommended;
    return true;
  });

  const getMarkerColor = (st: Station) => {
    if (st.communication_status === 'OFFLINE') return '#64748b'; // Gray
    switch (st.ai_status) {
      case 'CRITICAL': return '#f43f5e'; // Red
      case 'HIGH': return '#f97316'; // Orange
      case 'WARNING': return '#eab308'; // Yellow
      default: return '#10b981'; // Green
    }
  };

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      // Center around Delhi / NCR Hydrological Basin
      const map = L.map(mapContainerRef.current, {
        center: [28.65, 77.25],
        zoom: 10,
        zoomControl: false,
      });

      // Dark Matter Map Tiles
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://carto.com/">CARTO</a> & Central Water Commission',
        subdomains: 'abcd',
        maxZoom: 19,
      }).addTo(map);

      L.control.zoom({ position: 'bottomright' }).addTo(map);
      mapInstanceRef.current = map;
    }

    const map = mapInstanceRef.current;

    // Clear previous markers
    Object.values(markersRef.current).forEach(marker => marker.remove());
    markersRef.current = {};

    // Add Markers for filtered stations
    filteredStations.forEach(st => {
      const color = getMarkerColor(st);
      const isSelected = selectedStationId === st.id;

      const markerHtml = `
        <div style="position: relative; display: flex; align-items: center; justify-content: center;">
          <div style="
            width: ${isSelected ? '28px' : '22px'};
            height: ${isSelected ? '28px' : '22px'};
            background-color: ${color};
            border: 3px solid #0b132b;
            border-radius: 50%;
            box-shadow: 0 0 15px ${color};
            transition: all 0.3s ease;
          "></div>
          ${st.ai_status === 'CRITICAL' ? `
            <div style="
              position: absolute;
              width: 38px;
              height: 38px;
              border: 2px solid ${color};
              border-radius: 50%;
              animation: ripple 1.5s infinite;
            "></div>
          ` : ''}
        </div>
      `;

      const customIcon = L.divIcon({
        className: 'custom-leaflet-div-icon',
        html: markerHtml,
        iconSize: [30, 30],
        iconAnchor: [15, 15],
      });

      const popupHtml = `
        <div style="font-family: 'Inter', sans-serif; padding: 4px; width: 220px;">
          <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #2a3656; pb: 6px; margin-bottom: 8px;">
            <strong style="color: #38bdf8; font-size: 13px;">${st.id}</strong>
            <span style="background: ${color}22; color: ${color}; border: 1px solid ${color}44; border-radius: 4px; padding: 2px 6px; font-size: 10px; font-weight: bold;">
              ${st.ai_status}
            </span>
          </div>
          <div style="font-size: 12px; font-weight: bold; color: #f8fafc; margin-bottom: 4px;">${st.name}</div>
          <div style="font-size: 11px; color: #94a3b8; margin-bottom: 8px;">${st.location}</div>
          <div style="background: #0b132b; padding: 8px; border-radius: 8px; border: 1px solid #2a3656; font-family: monospace; font-size: 11px; margin-bottom: 8px;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 2px;">
              <span style="color: #94a3b8;">Water Level:</span>
              <strong style="color: #38bdf8;">${st.water_level.toFixed(2)} m</strong>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 2px;">
              <span style="color: #94a3b8;">Battery:</span>
              <span style="color: ${st.battery_percentage > 20 ? '#34d399' : '#f43f5e'}; font-weight: bold;">${st.battery_percentage}%</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span style="color: #94a3b8;">Comm Status:</span>
              <span style="color: ${st.communication_status === 'ONLINE' ? '#34d399' : '#f43f5e'}; font-weight: bold;">${st.communication_status}</span>
            </div>
          </div>
          <button id="btn-popup-${st.id}" style="
            width: 100%;
            background: linear-gradient(to right, #0284c7, #0d9488);
            color: white;
            border: none;
            padding: 6px;
            border-radius: 6px;
            font-size: 11px;
            font-weight: bold;
            cursor: pointer;
          ">Inspect AI Decision Pipeline →</button>
        </div>
      `;

      const marker = L.marker([st.lat, st.lng], { icon: customIcon }).addTo(map);
      marker.bindPopup(popupHtml);

      marker.on('click', () => {
        setSelectedStationId(st.id);
      });

      marker.on('popupopen', () => {
        const btn = document.getElementById(`btn-popup-${st.id}`);
        if (btn) {
          btn.onclick = () => {
            setSelectedStationId(st.id);
            setActiveTab('ai-pipeline');
          };
        }
      });

      markersRef.current[st.id] = marker;
    });

  }, [filteredStations, selectedStationId, setSelectedStationId, setActiveTab]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl mb-6 relative">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-hydro-500/20 border border-hydro-500/30 text-hydro-400">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-100">GIS Hydrological Network Map</h3>
            <p className="text-[11px] text-slate-400">Geospatial DWLR station markers & AI anomaly status</p>
          </div>
        </div>

        {/* Map Filters */}
        <div className="flex flex-wrap items-center gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs">
          <Filter className="w-3.5 h-3.5 text-slate-400 ml-1" />
          {(['ALL', 'NORMAL', 'WARNING', 'CRITICAL', 'OFFLINE', 'MAINTENANCE'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-2.5 py-1 rounded-lg font-semibold transition-colors text-[11px] ${
                filter === f
                  ? 'bg-hydro-500 text-white font-bold shadow'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Map Display Container */}
      <div className="relative w-full h-[450px] rounded-xl overflow-hidden border border-slate-800 shadow-inner">
        <div ref={mapContainerRef} className="w-full h-full" />

        {/* Map Legend Floating Overlay */}
        <div className="absolute bottom-4 left-4 z-20 bg-slate-900/90 backdrop-blur-md p-3 rounded-xl border border-slate-800 text-[11px] font-medium shadow-2xl space-y-1.5">
          <div className="font-bold text-slate-300 text-xs mb-1 border-b border-slate-800 pb-1">Marker Legend</div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-500 shadow-sm" />
            <span className="text-slate-300">Normal</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-amber-500 shadow-sm" />
            <span className="text-slate-300">Warning</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500 shadow-sm" />
            <span className="text-slate-300">Critical / High Anomaly</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-slate-500 shadow-sm" />
            <span className="text-slate-400">Offline</span>
          </div>
        </div>
      </div>
    </div>
  );
};

import { useEffect, useRef, useState, useCallback } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './page.css';
import ReportModal from '../home/components/ReportModal';
import { categoryColors, categoryIcons } from '@/mocks/issues';
import { useIssuesStore } from '@/hooks/useIssuesStore';


// Fix for Leaflet default icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});


export default function MapPage() {
const { issues } = useIssuesStore();
const [modalOpen, setModalOpen] = useState(false);
const [selected, setSelected] = useState<string | null>(null);
const [isVisible, setIsVisible] = useState(false);


// Refs
const mapRef = useRef<L.Map | null>(null);
const markersRef = useRef<Map<string, L.CircleMarker>>(new Map());
const issueLayerGroupRef = useRef<L.LayerGroup | null>(null);
const categoryLayerGroupsRef = useRef<Record<string, L.LayerGroup>>({});


// Initialize visibility
useEffect(() => {
setIsVisible(true);
}, []);


// Initialize map and add markers WITH OFFICIAL LAYER CONTROL ✅
useEffect(() => {
if (mapRef.current || !issues.length) return;


const map = L.map('map-container').setView([9.6465, 123.8585], 12);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors',
  maxZoom: 19,
}).addTo(map);

// ✅ CREATE MAIN LAYER GROUPS
issueLayerGroupRef.current = L.layerGroup().addTo(map);

// Create category layer groups
const categoryGroups: Record<string, L.LayerGroup> = {};
Object.keys(categoryColors).forEach(category => {
  categoryGroups[category] = L.layerGroup().addTo(map);
  categoryLayerGroupsRef.current[category] = categoryGroups[category];
});

// ✅ OFFICIAL LEAFLET LAYER CONTROL 👈 ADDED HERE
const baseLayers = {

"Street": L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
attribution: '© OpenStreetMap contributors'
}),
"Satellite": L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
attribution: '© Esri & USGS'
}),
"Terrain": L.tileLayer('https://{s}.terrain.cartocdn.com/tiles/natural-earth-2/{z}/{x}/{y}{r}.png', {
attribution: '© CARTO / NaturalEarth'
})
};


const overlayLayers = categoryGroups;


L.control.layers(baseLayers, overlayLayers).addTo(map);


mapRef.current = map;

// ✅ ADD MARKERS TO LAYERS (layers at bottom!)
issues.forEach((issue) => {
  if (issue.latitude && issue.longitude) {
    const categoryColor = categoryColors[issue.category] || '#6B7280';
    const bgColor = categoryColor.includes('yellow') ? '#EAB308' :
                   categoryColor.includes('blue') ? '#3B82F6' :
                   categoryColor.includes('orange') ? '#F97316' :
                   categoryColor.includes('purple') ? '#A855F7' :
                   '#6B7280';

    // Create marker
    const marker = L.circleMarker([issue.latitude!, issue.longitude!], {
      radius: 8,
      fillColor: bgColor,
      color: '#FFFFFF',
      weight: 2,
      opacity: 1,
      fillOpacity: 0.8,
    })
      .bindPopup(`
        <div class="p-2">
          <p class="font-semibold text-sm">${issue.title}</p>
          <p class="text-xs text-gray-600">${issue.barangay}</p>
          <p class="text-xs text-gray-500 mt-1">${issue.reporter}</p>
        </div>
      `);

    // Event handler ✅ FIXED
    const handleMarkerClick = () => {
      setSelected(issue.id ?? null);
      if (mapRef.current) {
        mapRef.current.flyTo([issue.latitude!, issue.longitude!], 16, {
          duration: 1.5,
        });
      }
    };

    // Attach events
    marker.on('click', handleMarkerClick);

    // ✅ ADD TO LAYERS (BOTTOM!)
if (issue.id) {
  markersRef.current.set(issue.id, marker);
}    issueLayerGroupRef.current?.addLayer(marker);
    categoryLayerGroupsRef.current[issue.category]?.addLayer(marker);
  }
});

// Cleanup
return () => {
  if (mapRef.current) {
    mapRef.current.remove();
    mapRef.current = null;
  }
  markersRef.current.clear();
  issueLayerGroupRef.current?.clearLayers();
  Object.values(categoryLayerGroupsRef.current).forEach(layer => layer.clearLayers());
};

}, [issues]);


// ✅ UPDATE MARKERS WHEN SELECTED CHANGES
useEffect(() => {
markersRef.current.forEach((marker, issueId) => {
const issue = issues.find(i => i.id === issueId);
if (issue) {
const categoryColor = categoryColors[issue.category] || '#6B7280';
const bgColor = categoryColor.includes('yellow') ? '#EAB308' :
categoryColor.includes('blue') ? '#3B82F6' :
categoryColor.includes('orange') ? '#F97316' :
categoryColor.includes('purple') ? '#A855F7' :
'#6B7280';


    marker.setStyle({
      radius: selected === issueId ? 12 : 8,
      fillColor: bgColor,
      fillOpacity: selected === issueId ? 0.9 : 0.8,
    });
  }
});

}, [selected, issues]);


// Handle list item click ✅ FIXED
const handleIssueClick = useCallback((issueId: string) => {
setSelected(selected === issueId ? null : issueId);


const issue = issues.find(i => i.id === issueId);
if (issue?.latitude && issue?.longitude && mapRef.current) {
  mapRef.current.flyTo([issue!.latitude!, issue!.longitude!], 16, {
    duration: 1.5,
  });
  
  const marker = markersRef.current.get(issueId);
  if (marker) {
    marker.openPopup();
  }
}

}, [issues, selected]);


// Cleanup on unmount
useEffect(() => {
return () => {
if (mapRef.current) {
mapRef.current.remove();
mapRef.current = null;
}
markersRef.current.clear();
issueLayerGroupRef.current?.clearLayers();
};
}, []);


return (
<>
<div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-[#F9F8F6] via-white to-blue-50/30 dark:from-[#111111] dark:via-neutral-950 dark:to-slate-900/30 transition-all duration-1000">


    {/* Animated Background */}
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50/60 via-white to-blue-50/60 dark:from-slate-900/60 dark:via-neutral-950 dark:to-slate-900/60 transition-all duration-1000"></div>
      <div className={`absolute top-32 left-16 w-80 h-80 bg-gradient-to-r from-[#E8533A]/8 to-transparent rounded-full blur-3xl transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animation: 'pulse-slow 5s ease-in-out infinite' }}></div>
      <div className={`absolute bottom-48 right-24 w-96 h-96 bg-gradient-to-l from-blue-100/20 dark:from-slate-800/30 to-transparent rounded-full blur-3xl transition-all duration-1000 ${isVisible ? 'opacity-100 delay-500' : 'opacity-0'}`} style={{ animation: 'pulse-slow 5s ease-in-out 0.5s infinite' }}></div>
      <div className={`absolute top-1/3 left-1/3 w-72 h-72 bg-gradient-to-b from-[#E8533A]/5 to-transparent rounded-full blur-xl transition-all duration-1000 ${isVisible ? 'opacity-100 delay-1000' : 'opacity-0'}`} style={{ animation: 'float 7s ease-in-out infinite' }}></div>
    </div>

    <main className="relative z-10 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-10">
        
        {/* Header Section */}
        <div className={`mb-12 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="inline-block text-xs font-bold tracking-widest text-[#E8533A] uppercase bg-[#E8533A]/5 dark:bg-[#E8533A]/20 px-3 py-1 rounded-full border border-[#E8533A]/20 transition-all duration-700 hover:scale-105 hover:shadow-lg hover:shadow-[#E8533A]/20 cursor-default">
            Issue Map
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-gray-900 via-gray-800 to-neutral-900 dark:from-white dark:via-gray-100 dark:to-white bg-clip-text text-transparent mt-4 mb-3 font-[Poppins] leading-tight transition-all duration-1000 delay-100">
            Bohol Issues Map
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl leading-relaxed transition-all duration-1000 delay-200">
            View reported issues across Bohol. Click markers to see details and help make our province better.
          </p>
        </div>
        
        {/* Map Container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Map Container */}
          <div className={`transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} style={{ transitionDelay: '300ms' }}>
            <div
              id="map-container"
              className="w-full rounded-3xl overflow-hidden border border-white/40 dark:border-gray-700/40 shadow-2xl shadow-white/20 dark:shadow-neutral-900/30 backdrop-blur-xl hover:shadow-3xl hover:shadow-white/30 dark:hover:shadow-neutral-900/40 transition-all duration-700 ease-out hover:-translate-y-1 hover:border-white/60 dark:hover:border-gray-600/60"
              style={{ height: '600px', position: 'relative', zIndex: 1, backdropFilter: 'blur(16px)' }}
            />
          </div>
          
          {/* Issues Section */}
          <div className={`transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '400ms' }}>
            <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-gray-900 to-neutral-900 dark:from-white dark:to-gray-100 bg-clip-text text-transparent mb-4 font-[Poppins] transition-all duration-700">
              Issues by Barangay
            </h2>
            <p className="text-base text-gray-600 dark:text-gray-300 mb-6 transition-all duration-700">
              Click an issue to expand details and fly to location on map.
            </p>
            
            {/* Issues Grid */}
            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 scrollbar-track-transparent">
              {issues.map((issue, index) => (
                <button
                  key={issue.id}
                  onClick={() => handleIssueClick(issue.id ?? "")}
                  className={`group text-left border rounded-2xl p-6 transition-all duration-700 ease-out cursor-pointer w-full hover:-translate-y-2 hover:shadow-2xl hover:shadow-white/20 dark:hover:shadow-neutral-900/30 hover:border-white/60 dark:hover:border-gray-600/60 backdrop-blur-xl ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${
                    selected === issue.id
                      ? 'ring-2 ring-[#E8533A]/30 bg-[#E8533A]/5 dark:bg-[#E8533A]/10 shadow-xl shadow-[#E8533A]/20 border-[#E8533A]/40'
                      : 'border-white/40 dark:border-gray-800/40 bg-white/60 dark:bg-neutral-800/60 hover:bg-white/80 dark:hover:bg-neutral-800/80'
                  }`}
                  style={{ 
                    transitionDelay: `${index * 100 + 500}ms`,
                    backdropFilter: 'blur(12px)'
                  }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className={`flex items-center gap-2 text-sm font-semibold px-3 py-1.5 rounded-full transition-all duration-500 ease-out group-hover:scale-105 ${categoryColors[issue.category] || 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'}`}>
                      <i className={`${categoryIcons[issue.category] || 'ri-question-mark-line'} text-sm transition-transform duration-500 group-hover:scale-110`}></i>
                      {issue.category}
                    </span>
                    <span className={`text-sm font-bold px-3 py-1.5 rounded-full transition-all duration-500 ease-out group-hover:scale-105 ${
                      issue.status === 'Pending'
                        ? 'bg-orange-100 dark:bg-orange-900/30 text-[#E8533A] dark:text-orange-300 border border-orange-200 dark:border-orange-800/50'
                        : 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 border border-green-200 dark:border-green-800/50'
                    }`}>
                      {issue.status}
                    </span>
                  </div>
                  
                  <p className="text-lg font-bold text-gray-900 dark:text-white leading-snug mb-3 transition-all duration-500 ease-out group-hover:text-[#E8533A]">
                    {issue.title}
                  </p>
                  
                  <div className="space-y-2">
                    <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2 transition-all duration-500 ease-out">
                      <i className="ri-map-pin-line text-[#E8533A] transition-transform duration-500 group-hover:scale-110"></i> 
                      {issue.barangay}
                    </p>
                    {issue.latitude && issue.longitude && (
                      <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2 transition-all duration-500 ease-out">
                        <i className="ri-map-pin-2-line text-[#E8533A] transition-transform duration-500 group-hover:scale-110"></i>
                        {issue.latitude.toFixed(4)}, {issue.longitude.toFixed(4)}
                      </p>
                    )}
                    <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2 transition-all duration-500 ease-out">
                      <i className="ri-user-line text-[#E8533A] transition-transform duration-500 group-hover:scale-110"></i> 
                      {issue.reporter} 
                      <span className="text-gray-400 mx-1">·</span>
                      <i className="ri-calendar-line text-[#E8533A] transition-transform duration-500 group-hover:scale-110"></i> 
                      {issue.date}
                    </p>
                  </div>
                  
                  {selected === issue.id && (
                    <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700 transition-all duration-500 ease-out animate-slide-in">
                      <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed transition-all duration-500 ease-out">
                        {issue.description || 'No description available.'}
                      </p>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
  
  <ReportModal open={modalOpen} onClose={() => setModalOpen(false)} />

  <style>{`
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-25px); }
    }
    @keyframes pulse-slow {
      0%, 100% { opacity: 0.5; transform: scale(1); }
      50% { opacity: 1; transform: scale(1.05); }
    }
    @keyframes slide-in {
      from { opacity: 0; transform: translateY(10px); max-height: 0; }
      to { opacity: 1; transform: translateY(0); max-height: 500px; }
    }
    .animate-slide-in {
      animation: slide-in 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
    }
    .scrollbar-thin::-webkit-scrollbar {
      width: 6px;
    }
    .scrollbar-thin::-webkit-scrollbar-track {
      background: transparent;
    }
    .scrollbar-thin::-webkit-scrollbar-thumb {
      border-radius: 3px;
    }
  `}</style>
</>

);
}
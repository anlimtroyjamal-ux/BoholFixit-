import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useNavigate } from 'react-router-dom'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

// Fix for default icons
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
})
L.Marker.prototype.options.icon = DefaultIcon

function MapBoundsHandler({ issues }: { issues: Issue[] }) {
  const map = useMap()
  useEffect(() => {
    const validIssues = issues.filter(i => i.latitude && i.longitude)
    if (validIssues.length > 0) {
      const bounds = L.latLngBounds(validIssues.map(i => [i.latitude!, i.longitude!] as [number, number]))
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 15 })
    }
  }, [issues, map])
  return null
}

function ZoomHandler({ coords }: { coords: [number, number] | null }) {
  const map = useMap()
  useEffect(() => {
    if (coords) {
      map.flyTo(coords, 17, { animate: true, duration: 1.5 })
    }
  }, [coords, map])
  return null
}

interface Issue {
  id: string;
  user_id: string;
  title: string;
  description: string;
  location: string;
  latitude: number | null;
  longitude: number | null;
  status: 'Pending' | 'In Progress' | 'Resolved';
  created_at: string;
  is_archived?: boolean;
  profiles?: {
    email: string;
  };
}

export default function AdminDashboardPage() {
  const [issues, setIssues] = useState<Issue[]>([])
  const [loading, setLoading] = useState(true)
  const [activeCoords, setActiveCoords] = useState<[number, number] | null>(null)
  const [isDark, setIsDark] = useState(true) 
  const [viewArchived, setViewArchived] = useState(false)
  const [mapFilter, setMapFilter] = useState<'All' | 'Live' | 'Resolved'>('All') 
  const navigate = useNavigate()

  useEffect(() => { fetchIssues() }, [viewArchived])

  const fetchIssues = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('issues')
      .select(`*, profiles:user_id (email)`)
      .eq('is_archived', viewArchived)
      .order('created_at', { ascending: false })

    if (!error && data) {
      setIssues(data as any[])
    }
    setLoading(false)
  }

  const updateStatus = async (issue: Issue, newStatus: string) => {
    const { error } = await supabase.from('issues').update({ status: newStatus }).eq('id', issue.id)
    if (!error) {
      setIssues(prev => prev.map(i => i.id === issue.id ? { ...i, status: newStatus as any } : i));
      if (newStatus === 'Resolved') {
        const targetEmail = issue.profiles?.email;
        if (targetEmail) {
          await supabase.functions.invoke('send-email', {
            body: { userEmail: targetEmail, issueTitle: issue.title }
          });
          alert(`✅ Resolved! Email sent to ${targetEmail}`);
        }
      }
    }
  }

  const deleteIssue = async (id: string) => {
    if (window.confirm("Confirm: Are you sure?")) {
      const { error } = await supabase.from('issues').delete().eq('id', id)
      if (!error) fetchIssues()
    }
  }

  const toggleArchive = async (id: string, currentStatus: boolean) => {
    const actionText = currentStatus ? "Restore" : "Archive";
    if (window.confirm(`Are you sure you want to ${actionText} this issue?`)) {
      const { error } = await supabase.from('issues').update({ is_archived: !currentStatus }).eq('id', id)
      if (!error) fetchIssues()
    }
  }

  const deleteResolvedHistory = async () => {
    const resolvedIds = issues.filter(i => i.status === 'Resolved').map(i => i.id);
    if (resolvedIds.length === 0) return alert("No resolved issues to delete.");
    if (window.confirm(`Delete all ${resolvedIds.length} resolved records?`)) {
      const { error } = await supabase.from('issues').delete().in('id', resolvedIds);
      if (!error) fetchIssues();
    }
  }

  const archiveResolvedHistory = async () => {
    const resolvedIds = issues.filter(i => i.status === 'Resolved').map(i => i.id);
    if (resolvedIds.length === 0) return alert("No resolved issues to archive.");
    if (window.confirm(`Archive all ${resolvedIds.length} resolved records?`)) {
      const { error } = await supabase.from('issues').update({ is_archived: true }).in('id', resolvedIds);
      if (!error) fetchIssues();
    }
  }

  const handleRowClick = (lat: number | null, lng: number | null) => {
    if (lat && lng) {
      setActiveCoords([lat, lng])
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const mapIssues = issues.filter(issue => {
    if (mapFilter === 'Live') return issue.status !== 'Resolved';
    if (mapFilter === 'Resolved') return issue.status === 'Resolved';
    return true;
  });

  const activeReports = issues.filter(i => i.status !== 'Resolved');
  const resolvedReports = issues.filter(i => i.status === 'Resolved');

  return (
    <div className={`min-h-screen transition-all duration-500 font-sans ${isDark ? 'bg-[#0F0A0A] text-stone-200' : 'bg-[#FFF9F7] text-[#332D2D]'}`}>
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-40">
        <div className={`absolute top-[-10%] left-[-5%] w-[600px] h-[600px] blur-[150px] rounded-full transition-colors duration-1000 ${isDark ? 'bg-orange-900/30' : 'bg-orange-100'}`}></div>
        <div className={`absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] blur-[120px] rounded-full transition-colors duration-1000 ${isDark ? 'bg-red-900/20' : 'bg-red-50'}`}></div>
      </div>

      <div className="relative max-w-7xl mx-auto p-4 md:p-10 space-y-8">
        <header className={`flex flex-col md:flex-row justify-between items-start md:items-center gap-6 p-8 rounded-[3rem] border transition-all ${isDark ? 'bg-[#1A1414]/80 border-white/5 shadow-2xl' : 'bg-white border-orange-100 shadow-sm'}`}>
          <div className="space-y-1">
            <h1 className={`text-4xl font-serif font-bold tracking-tight italic ${isDark ? 'text-orange-500' : 'text-[#4A1D1D]'}`}>
              BoholFixit <span className={isDark ? 'text-stone-100' : 'text-red-600'}>Monitor</span>
            </h1>
            <p className={`text-sm font-medium ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>Admin Operations Dashboard</p>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => setIsDark(!isDark)} className={`p-4 rounded-full shadow-md transition-all ${isDark ? 'bg-orange-900/40 text-orange-400' : 'bg-stone-100 text-stone-600'}`}>{isDark ? '☀️' : '🌙'}</button>
            <button onClick={() => setViewArchived(!viewArchived)} className={`px-5 py-3 text-xs font-bold rounded-full border transition-all ${viewArchived ? 'bg-orange-600 text-white' : 'bg-transparent border-orange-200 text-orange-600 hover:bg-orange-50'}`}>
              {viewArchived ? '🔥 Show Active' : '📁 Open Archives'}
            </button>
            <button onClick={() => navigate('/admin')} className="px-8 py-3 bg-red-900/80 text-white rounded-full text-xs font-bold hover:bg-red-700 shadow-lg shadow-red-900/20">Logout</button>
          </div>
        </header>

        {/* MAP SECTION */}
        <div className="space-y-4">
          <div className="flex justify-between items-end px-6">
            <h2 className={`text-xl font-serif font-bold ${isDark ? 'text-orange-500' : 'text-[#4A1D1D]'}`}>Geospatial View</h2>
            <div className={`flex p-1 rounded-full border ${isDark ? 'bg-orange-950/20 border-white/5' : 'bg-stone-100 border-stone-200'}`}>
              {(['All', 'Live', 'Resolved'] as const).map((mode) => (
                <button key={mode} onClick={() => setMapFilter(mode)} className={`px-4 py-1.5 text-[10px] font-black uppercase tracking-tighter rounded-full transition-all ${mapFilter === mode ? 'bg-orange-600 text-white' : 'text-stone-500'}`}>
                  {mode}
                </button>
              ))}
            </div>
          </div>
          <div className={`p-3 rounded-[3.5rem] border transition-all h-[450px] overflow-hidden ${isDark ? 'bg-[#1A1414] border-white/5 shadow-2xl' : 'bg-white border-orange-100 shadow-xl'}`}>
            <MapContainer center={[9.6725, 123.8730]} zoom={11} className="h-full w-full rounded-[3rem] z-0 grayscale-[0.2] contrast-[1.1]">
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <ZoomHandler coords={activeCoords} />
              <MapBoundsHandler issues={mapIssues} />
              {mapIssues.map((issue) => (
                issue.latitude && issue.longitude && (
                  <Marker key={issue.id} position={[issue.latitude, issue.longitude]}>
                    <Popup>
                      <div className="font-sans text-center">
                        <p className="font-bold text-orange-800">{issue.title}</p>
                        <p className="text-[10px] text-stone-500">{issue.status}</p>
                      </div>
                    </Popup>
                  </Marker>
                )
              ))}
            </MapContainer>
          </div>
        </div>

        {/* OPERATIONS TABLE */}
        <div className="space-y-6">
          <h2 className={`text-2xl font-serif font-bold ml-4 ${isDark ? 'text-orange-500' : 'text-[#4A1D1D]'}`}>
            {viewArchived ? 'Archived Records' : 'Live Operations'}
          </h2>
          <div className={`rounded-[3rem] border overflow-hidden transition-all shadow-sm ${isDark ? 'bg-[#1A1414] border-white/5' : 'bg-white border-orange-100'}`}>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className={`${isDark ? 'bg-white/[0.03] text-stone-500' : 'bg-orange-50/50 text-stone-400'} text-[10px] font-bold uppercase tracking-widest`}>
                    <th className="px-10 py-7">Reporter Email</th>
                    <th className="px-10 py-7">Incident</th>
                    <th className="px-10 py-7">Description</th>
                    <th className="px-10 py-7 text-center">Status</th>
                    <th className="px-10 py-7 text-right">Ops</th>
                  </tr>
                </thead>
                <tbody className={`divide-y ${isDark ? 'divide-white/5' : 'divide-stone-50'}`}>
                  {activeReports.map((issue) => (
                    <tr key={issue.id} onClick={() => handleRowClick(issue.latitude, issue.longitude)} className={`transition-all cursor-pointer group ${isDark ? 'hover:bg-orange-500/5' : 'hover:bg-orange-50/30'}`}>
                      <td className="px-10 py-8">
                        <div className={`text-[11px] font-bold ${isDark ? 'text-orange-400' : 'text-orange-700'}`}>{issue.profiles?.email || "No Email"}</div>
                        <div className="text-[10px] text-stone-400 mt-1 uppercase font-black">{new Date(issue.created_at).toLocaleDateString()}</div>
                      </td>
                      <td className="px-10 py-8">
                        <div className={`font-bold uppercase tracking-tight group-hover:text-orange-500 ${isDark ? 'text-white' : 'text-[#4A1D1D]'}`}>{issue.title}</div>
                        <div className="text-[10px] text-stone-500 mt-1 italic">📍 {issue.location}</div>
                      </td>
                      <td className="px-10 py-8">
                        <p className={`text-xs leading-relaxed line-clamp-2 max-w-[200px] ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>{issue.description || 'N/A'}</p>
                      </td>
                      <td className="px-10 py-8 text-center" onClick={(e) => e.stopPropagation()}>
                        <select value={issue.status} onChange={(e) => updateStatus(issue, e.target.value)} className={`text-[11px] font-black p-2.5 rounded-full outline-none border-none shadow-sm ${isDark ? 'bg-orange-950/50 text-orange-400' : 'bg-orange-50 text-orange-800'}`}>
                          <option value="Pending">Pending</option>
                          <option value="In Progress">Processing</option>
                          <option value="Resolved">Resolved</option>
                        </select>
                      </td>
                      <td className="px-10 py-8 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex justify-end gap-3">
                          {/* RESTORE / ARCHIVE BUTTON */}
                          <button 
                            onClick={() => toggleArchive(issue.id, !!issue.is_archived)} 
                            className="p-2 text-stone-300 hover:text-orange-500 text-lg transition-all"
                            title={viewArchived ? "Restore to Active" : "Archive Issue"}
                          >
                            {viewArchived ? '📤' : '📁'}
                          </button>
                          <button onClick={() => deleteIssue(issue.id)} className="p-2 text-stone-300 hover:text-red-500 text-lg">🗑️</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* RESOLVED HISTORY SECTION */}
        <div className={`space-y-6 pt-10 ${isDark ? 'opacity-70' : 'opacity-80'}`}>
          <div className="flex justify-between items-center px-4">
            <h2 className={`text-xl font-serif font-bold ${isDark ? 'text-stone-500' : 'text-stone-400'}`}>Resolved History</h2>
            <div className="flex gap-4">
               {!viewArchived && <button onClick={archiveResolvedHistory} className="text-[10px] font-bold uppercase tracking-wider px-4 py-2 rounded-full border border-orange-500/30 text-orange-500 hover:bg-orange-500/10">Archive All Resolved</button>}
               <button onClick={deleteResolvedHistory} className="text-[10px] font-bold uppercase tracking-wider px-4 py-2 rounded-full border border-red-500/30 text-red-500 hover:bg-red-500/10">Delete All Resolved</button>
            </div>
          </div>
          <div className={`rounded-[3rem] border overflow-hidden transition-all shadow-inner ${isDark ? 'bg-[#0F0A0A] border-white/5' : 'bg-[#fcfdfc] border-stone-50'}`}>
            <table className="w-full text-left">
              <tbody className={`divide-y ${isDark ? 'divide-white/5' : 'divide-stone-50'}`}>
                {resolvedReports.map((issue) => (
                  <tr key={issue.id} className={isDark ? 'text-stone-500' : 'text-stone-400'}>
                    <td className="px-10 py-6 text-[11px] w-56 font-bold">{issue.profiles?.email || 'N/A'}</td>
                    <td className="px-10 py-6 font-medium italic">{issue.title}</td>
                    <td className="px-10 py-6 text-right font-black text-[9px] uppercase tracking-widest text-orange-600/60">Success ☄️</td>
                    <td className="px-10 py-6 text-right">
                      <button 
                        onClick={() => toggleArchive(issue.id, !!issue.is_archived)} 
                        className="text-stone-400 hover:text-orange-500"
                        title="Restore"
                      >
                        {viewArchived ? '📤' : ''}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
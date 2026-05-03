import { useState, useEffect } from 'react';
import ReportModal from '../home/components/ReportModal';
import { categoryColors, categoryIcons } from '@/mocks/issues';
import { useIssuesStore } from '@/hooks/useIssuesStore';

const CATEGORIES = ['All', 'Garbage', 'Flooding', 'Roads', 'Streetlights', 'Other'] as const;
const STATUSES = ['All', 'Pending', 'Fixed'] as const;

export default function IssuesPage() {
  const { issues } = useIssuesStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [category, setCategory] = useState<string>('All');
  const [status, setStatus] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const filtered = issues.filter((i) => {
    const matchCat = category === 'All' || i.category === category;
    const matchStatus = status === 'All' || i.status === status;
    const matchSearch = i.title.toLowerCase().includes(search.toLowerCase()) ||
      i.barangay.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchStatus && matchSearch;
  });

  return (
    <>
      <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-[#F9F8F6] via-white to-blue-50/30 dark:from-[#111111] dark:via-neutral-950 dark:to-slate-900/30 transition-all duration-1000">
        
        {/* Animated Background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-50/60 via-white to-blue-50/60 dark:from-slate-900/60 dark:via-neutral-950 dark:to-slate-900/60 transition-all duration-1000"></div>
          <div className={`absolute top-24 left-12 w-80 h-80 bg-gradient-to-r from-[#E8533A]/8 to-transparent rounded-full blur-3xl transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animation: 'pulse-slow 5s ease-in-out infinite' }}></div>
          <div className={`absolute bottom-40 right-20 w-96 h-96 bg-gradient-to-l from-blue-100/20 dark:from-slate-800/30 to-transparent rounded-full blur-3xl transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animation: 'pulse-slow 5s ease-in-out 0.5s infinite' }}></div>
          <div className={`absolute top-1/2 left-1/4 w-72 h-72 bg-gradient-to-b from-[#E8533A]/5 to-transparent rounded-full blur-xl transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animation: 'float 7s ease-in-out infinite' }}></div>
        </div>

        <main className="relative z-10 min-h-screen">
          <div className="max-w-5xl mx-auto px-4 md:px-6 py-10">
            
            {/* Header Section */}
            <div className={`mb-12 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <span className="inline-block text-xs font-bold tracking-widest text-[#E8533A] uppercase bg-[#E8533A]/5 dark:bg-[#E8533A]/20 px-3 py-1 rounded-full border border-[#E8533A]/20 transition-all duration-700 hover:scale-105 hover:shadow-lg hover:shadow-[#E8533A]/20 cursor-default">
                All Reports
              </span>
              <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-gray-900 via-gray-800 to-neutral-900 dark:from-white dark:via-gray-100 dark:to-white bg-clip-text text-transparent mt-4 mb-3 font-[Poppins] leading-tight transition-all duration-1000 delay-100">
                Community Issues
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl leading-relaxed transition-all duration-1000 delay-200">
                Browse and filter all reported issues across Bohol. Help us make our province better.
              </p>
            </div>
            
            {/* Filters Section */}
            <div className={`flex flex-col sm:flex-row gap-4 mb-8 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '300ms' }}>
              <div className="relative flex-1">
                <i className="ri-search-line absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 text-base transition-all duration-500"></i>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by title or barangay..."
                  className="w-full pl-12 pr-4 py-3 text-sm border-2 border-gray-200/50 dark:border-gray-700/50 bg-white/70 dark:bg-neutral-800/70 backdrop-blur-sm rounded-2xl text-gray-800 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-[#E8533A]/70 focus:ring-4 focus:ring-[#E8533A]/20 transition-all duration-300 ease-out hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-lg shadow-sm"
                />
              </div>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="border-2 border-gray-200/50 dark:border-gray-700/50 bg-white/70 dark:bg-neutral-800/70 backdrop-blur-sm rounded-2xl px-4 py-3 text-sm text-gray-800 dark:text-gray-200 focus:outline-none focus:border-[#E8533A]/70 focus:ring-4 focus:ring-[#E8533A]/20 transition-all duration-300 ease-out hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-lg shadow-sm cursor-pointer"
              >
                {CATEGORIES.map((c) => <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>)}
              </select>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="border-2 border-gray-200/50 dark:border-gray-700/50 bg-white/70 dark:bg-neutral-800/70 backdrop-blur-sm rounded-2xl px-4 py-3 text-sm text-gray-800 dark:text-gray-200 focus:outline-none focus:border-[#E8533A]/70 focus:ring-4 focus:ring-[#E8533A]/20 transition-all duration-300 ease-out hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-lg shadow-sm cursor-pointer"
              >
                {STATUSES.map((s) => <option key={s} value={s}>{s === 'All' ? 'All Statuses' : s}</option>)}
              </select>
            </div>
            
            {/* Results Count */}
            <div className={`mb-6 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '400ms' }}>
              <p className="text-sm text-gray-600 dark:text-gray-300 transition-all duration-700">
                {filtered.length} issue{filtered.length !== 1 ? 's' : ''} found
              </p>
            </div>
            
            {filtered.length === 0 ? (
              <div className={`text-center py-20 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} style={{ transitionDelay: '500ms' }}>
                <div className="w-16 h-16 flex items-center justify-center bg-gray-100/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl mx-auto mb-6 shadow-lg transition-all duration-700 hover:scale-110 hover:shadow-2xl hover:shadow-gray-200 dark:hover:shadow-gray-900">
                  <i className="ri-inbox-line text-3xl text-gray-400 dark:text-gray-500 transition-all duration-500"></i>
                </div>
                <p className="font-bold text-lg text-gray-900 dark:text-white transition-all duration-700">No issues found</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 transition-all duration-700">Try adjusting your filters</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((issue, index) => (
                  <div 
                    key={issue.id} 
                    className={`group bg-white/60 dark:bg-neutral-800/60 backdrop-blur-xl border border-white/40 dark:border-gray-700/40 rounded-3xl p-6 flex flex-col gap-4 hover:shadow-2xl hover:shadow-white/20 dark:hover:shadow-neutral-900/30 hover:border-white/60 dark:hover:border-gray-600/60 hover:-translate-y-2 transition-all duration-700 ease-out cursor-pointer ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                    style={{ 
                      transitionDelay: `${index * 100 + 600}ms`,
                      backdropFilter: 'blur(12px)'
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`flex items-center gap-2 text-sm font-semibold px-3 py-1.5 rounded-full transition-all duration-500 ease-out group-hover:scale-105 ${categoryColors[issue.category]}`}>
                        <i className={`${categoryIcons[issue.category]} text-sm transition-transform duration-500 group-hover:scale-110`}></i>
                        {issue.category}
                      </span>
                      <span className={`text-sm font-bold px-3 py-1.5 rounded-full transition-all duration-500 ease-out group-hover:scale-105 ${
                        issue.status === 'Pending'
                          ? 'bg-orange-100 dark:bg-orange-900/30 text-[#E8533A] dark:text-orange-300'
                          : 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                      }`}>
                        {issue.status === 'Pending' ? <><i className="ri-time-line mr-1"></i>Pending</> : <><i className="ri-checkbox-circle-line mr-1"></i>Fixed</>}
                      </span>
                    </div>
                    
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-snug transition-all duration-500 ease-out group-hover:text-[#E8533A]">
                      {issue.title}
                    </h3>
                    
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed line-clamp-2 transition-all duration-500 ease-out">
                      {issue.description}
                    </p>
                    
                    <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 dark:text-gray-400 mt-auto pt-3 border-t border-gray-100 dark:border-gray-700 transition-all duration-500 ease-out">
                      <span className="flex items-center gap-1.5 transition-all duration-500 ease-out group-hover:text-[#E8533A]">
                        <i className="ri-map-pin-line text-[#E8533A] transition-transform duration-500 group-hover:scale-110"></i> {issue.barangay}
                      </span>
                      <span className="flex items-center gap-1.5 transition-all duration-500 ease-out group-hover:text-[#E8533A]">
                        <i className="ri-calendar-line text-[#E8533A] transition-transform duration-500 group-hover:scale-110"></i> {issue.date}
                      </span>
                      <span className="flex items-center gap-1.5 ml-auto transition-all duration-500 ease-out group-hover:text-[#E8533A]">
                        <i className="ri-user-line text-[#E8533A] transition-transform duration-500 group-hover:scale-110"></i> {issue.reporter}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
      
      <ReportModal open={modalOpen} onClose={() => setModalOpen(false)} />

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-25px); }
        }
        .animate-float {
          animation: float 7s ease-in-out infinite;
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        .animate-pulse-slow {
          animation: pulse-slow 5s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        @keyframes slide-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-in {
          animation: slide-in 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }
      `}</style>
    </>
  );
}
import { Link } from 'react-router-dom';
import { categoryColors, categoryIcons } from '../../../mocks/issues';
import { useIssuesStore } from '@/hooks/useIssuesStore';

export default function RecentIssues() {
  const { issues } = useIssuesStore();
  const recent = issues.slice(0, 4);

  return (
    <section className="bg-[#FAFAF8] py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#E8533A] border border-[#E8533A]/30 px-3 py-1 rounded-full">
              Community Dashboard
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Recent Community Reports
            </h2>
          </div>
          <Link to="/issues" className="text-sm font-semibold text-[#E8533A] hover:underline whitespace-nowrap flex items-center gap-1">
            View All Issues <i className="ri-arrow-right-line"></i>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {recent.map((issue) => (
            <div
              key={issue.id}
              className="bg-white rounded-xl overflow-hidden border border-gray-100 hover:border-[#E8533A]/30 transition-all duration-200 cursor-pointer group"
            >
              {issue.photo ? (
                <div className="w-full h-40 overflow-hidden">
                  <img
                    src={issue.photo}
                    alt={issue.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ) : (
                <div className="w-full h-40 bg-gray-100 flex items-center justify-center">
                  <i className={`${categoryIcons[issue.category]} text-4xl text-gray-300`}></i>
                </div>
              )}

              <div className="p-4">
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${categoryColors[issue.category]} mb-3`}
                >
                  <i className={`${categoryIcons[issue.category]} text-xs`}></i>
                  {issue.category}
                </span>

                <h3 className="text-sm font-bold text-gray-900 leading-snug mb-2 line-clamp-2">
                  {issue.title}
                </h3>

                <div className="flex items-center gap-1 text-xs text-gray-400 mb-3">
                  <i className="ri-map-pin-line"></i>
                  <span className="truncate">{issue.barangay}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">{issue.date}</span>
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap ${
                      issue.status === 'Fixed'
                        ? 'bg-green-100 text-green-700'
                        : 'border border-[#E8533A]/40 text-[#E8533A]'
                    }`}
                  >
                    {issue.status === 'Fixed' ? (
                      <span className="flex items-center gap-1">
                        <i className="ri-checkbox-circle-line"></i> Fixed
                      </span>
                    ) : (
                      <span className="flex items-center gap-1">
                        <i className="ri-time-line"></i> Pending
                      </span>
                    )}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
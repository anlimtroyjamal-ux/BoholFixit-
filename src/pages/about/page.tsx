import { Link } from 'react-router-dom';
const team = [
  {
    name: 'Mayor Ricardo Lim',
    role: 'Project Sponsor',
    photo: 'https://picsum.photos/seed/team-mayor/200/200',
    desc: 'Champion of transparent governance and community-driven development in Bohol.',
  },
  {
    name: 'Engr. Maria Santos',
    role: 'Infrastructure Lead',
    photo: 'https://picsum.photos/seed/team-engr/200/200',
    desc: 'Oversees issue validation and coordinates with DPWH for road and drainage repairs.',
  },
  {
    name: 'Ana Reyes',
    role: 'Community Coordinator',
    photo: 'https://picsum.photos/seed/team-ana/200/200',
    desc: 'Bridges the gap between barangay residents and local government units.',
  },
  {
    name: 'Juan dela Cruz',
    role: 'Tech & Platform',
    photo: 'https://picsum.photos/seed/team-juan/200/200',
    desc: 'Builds and maintains the platform to ensure it stays fast, reliable, and easy to use.',
  },
];
const values = [
  {
    icon: 'ri-community-line',
    title: 'Community First',
    desc: 'Every feature is designed with Bohol residents in mind — simple, accessible, and impactful.',
  },
  {
    icon: 'ri-eye-line',
    title: 'Transparency',
    desc: 'All reported issues are publicly visible. Residents can track progress and hold authorities accountable.',
  },
  {
    icon: 'ri-speed-up-line',
    title: 'Fast Response',
    desc: 'Reports are immediately visible to local authorities, enabling faster response and resolution.',
  },
  {
    icon: 'ri-shield-check-line',
    title: 'Accountability',
    desc: 'Status updates ensure that no issue is forgotten. Every report is tracked until resolved.',
  },
];
const stats = [
  { value: '1,240+', label: 'Issues Reported' },
  { value: '623+', label: 'Issues Resolved' },
  { value: '38', label: 'Barangays Covered' },
  { value: '4.8k', label: 'Active Residents' },
];
export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FAFAF8] pt-20">
      {/* Hero */}
      <div className="relative overflow-hidden bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#E8533A] border border-[#E8533A]/30 px-3 py-1 rounded-full">
              About Bohol FixIt
            </span>
            <h1
              className="text-3xl md:text-5xl font-bold text-gray-900 mt-5 mb-5 leading-tight"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Building Stronger
              <br />
              <span className="text-[#E8533A]">Communities</span> Together
            </h1>
            <p className="text-gray-500 text-base leading-relaxed mb-6">
              Bohol FixIt was born from a simple idea: what if every resident of Bohol could easily report a problem and see it get fixed? We believe that transparent, community-driven governance leads to a better quality of life for everyone.
            </p>
            <p className="text-gray-500 text-base leading-relaxed mb-8">
              Our platform bridges the gap between residents and local authorities, making it easier than ever to report issues like broken roads, flooding, garbage, and malfunctioning streetlights — and track them until they're resolved.
            </p>
            <Link
              to="/report"
              className="inline-flex items-center gap-2 bg-[#E8533A] text-white font-semibold px-7 py-3.5 rounded-full hover:bg-[#d44530] transition-colors whitespace-nowrap"
            >
              <i className="ri-map-pin-add-line"></i>
              Start Reporting
            </Link>
          </div>
          <div className="relative">
            <div className="rounded-2xl overflow-hidden h-80 md:h-96">
              <img
                src="https://picsum.photos/seed/bohol-community/700/500"
                alt="Community meeting in Bohol"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white rounded-xl border border-gray-100 p-4 flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center bg-green-100 rounded-full">
                <i className="ri-checkbox-circle-fill text-green-500 text-xl"></i>
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">623+ Issues</p>
                <p className="text-xs text-gray-400">Successfully Resolved</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Values */}
      <div className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="text-center mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#E8533A] border border-[#E8533A]/30 px-3 py-1 rounded-full">
              Our Values
            </span>
            <h2
              className="text-3xl md:text-4xl font-bold text-gray-900 mt-4"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              What We Stand For
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-white rounded-xl border border-gray-100 p-6">
                <div className="w-12 h-12 flex items-center justify-center bg-[#E8533A]/10 rounded-xl mb-4">
                  <i className={`${v.icon} text-2xl text-[#E8533A]`}></i>
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Team */}
      <div className="bg-white py-20 md:py-24 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="text-center mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#E8533A] border border-[#E8533A]/30 px-3 py-1 rounded-full">
              The Team
            </span>
            <h2
              className="text-3xl md:text-4xl font-bold text-gray-900 mt-4"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              People Behind Bohol FixIt
            </h2>
            <p className="text-gray-400 text-sm mt-3 max-w-xl mx-auto">
              A dedicated group of public servants, engineers, and tech builders working together to make Bohol better.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div key={member.name} className="flex flex-col items-center text-center bg-[#FAFAF8] rounded-2xl border border-gray-100 p-6">
                <div className="w-20 h-20 rounded-full overflow-hidden mb-4 border-2 border-[#E8533A]/20">
                  <img src={member.photo} alt={member.name} className="w-full h-full object-cover object-top" />
                </div>
                <h3 className="text-sm font-bold text-gray-900">{member.name}</h3>
                <p className="text-xs text-[#E8533A] font-semibold mt-1 mb-3">{member.role}</p>
                <p className="text-xs text-gray-400 leading-relaxed">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Stats */}
      <div className="bg-[#FAFAF8] border-t border-gray-100 py-14">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-3xl md:text-4xl font-extrabold text-[#E8533A]" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  {s.value}
                </p>
                <p className="text-sm text-gray-400 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Mission Banner */}
      <div className="bg-[#1A1A2E] py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <i className="ri-map-pin-2-fill text-4xl text-[#E8533A] mb-5 block"></i>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-5" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Our Mission
          </h2>
          <p className="text-gray-400 text-base leading-relaxed mb-10">
            To empower every resident of Bohol to actively participate in improving their community by reporting problems quickly and efficiently — making local governance more transparent, responsive, and accountable to the people it serves.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/report" className="flex items-center gap-2 bg-[#E8533A] text-white font-semibold px-7 py-3.5 rounded-full hover:bg-[#d44530] transition-colors whitespace-nowrap">
              <i className="ri-map-pin-add-line"></i>
              Report an Issue
            </Link>
            <Link to="/contact" className="flex items-center gap-2 border border-white/30 text-white font-semibold px-7 py-3.5 rounded-full hover:border-white/60 transition-colors whitespace-nowrap">
              <i className="ri-mail-line"></i>
              Get in Touch
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
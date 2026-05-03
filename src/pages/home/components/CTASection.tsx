import { Link } from 'react-router-dom';
export default function CTASection() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://picsum.photos/seed/bohol-cta/1600/600')`,
        }}
      />
      <div className="absolute inset-0 bg-[#E8533A]/85" />
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <h2
          className="text-4xl md:text-5xl font-extrabold text-white mb-4"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          Spot a Problem?
        </h2>
        <p className="text-white/80 text-lg mb-10">
          It takes less than 2 minutes to make a difference. Report a community issue today and help make Bohol a better place for everyone.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/report"
            className="flex items-center gap-2 bg-white text-[#E8533A] font-bold px-8 py-4 rounded-full hover:bg-gray-100 transition-colors whitespace-nowrap text-base"
          >
            <i className="ri-add-circle-fill text-lg"></i>
            Submit a Report
          </Link>
          <Link
            to="/issues"
            className="flex items-center gap-2 border-2 border-white/60 text-white font-semibold px-8 py-4 rounded-full hover:border-white transition-colors whitespace-nowrap text-base"
          >
            <i className="ri-list-check-2"></i>
            Browse All Issues
          </Link>
        </div>
      </div>
    </section>
  );
}
import { useNavigate } from "react-router-dom";
import { useReportModal } from "@/context/ReportModalContext";

export default function HeroSection() {
  const navigate = useNavigate();
  const { open: openReportModal } = useReportModal();

  const openIssueList = () => {
    navigate("/issues");
  };

  return (
    <>
      <section className="relative min-h-[600px] md:min-h-[700px] flex items-center justify-center overflow-hidden">
        <img
          src="https://readdy.ai/api/search-image?query=aerial view of Bohol Philippines island coastline lush green tropical landscape with turquoise ocean waters and white sandy beaches, golden hour warm light, vivid colors, cinematic wide shot photography&width=1600&height=900&seq=hero-bohol&orientation=landscape"
          alt="Bohol Philippines"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60"></div>

        <div className="relative z-10 w-full max-w-4xl mx-auto px-6 text-center py-20">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs font-semibold px-4 py-2 rounded-full mb-6">
            <i className="ri-map-pin-2-fill text-[#E8533A]"></i>
            Bohol, Philippines
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
            Report. Track. <span className="text-[#E8533A]">Fix.</span>
          </h1>

          <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
            Help keep Bohol clean and safe. Report local issues; potholes, flooding, broken streetlights and track when they get resolved.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={openReportModal}
              className="flex items-center gap-2 bg-[#E8533A]  hover:bg-[#d44530] text-white font-bold  px-8 py-4 rounded-full text-base transition-all cursor-pointer whitespace-nowrap"
            >
              <i className="ri-add-circle-line text-lg"></i>
              Report an Issue
            </button>

            <button
              onClick={openIssueList}
              className="flex items-center gap-2 border-2 border-white/60 backdrop-blur-sm bg-white/10 text-white font-semibold px-8 py-4 rounded-full hover:border-white transition-colors whitespace-nowrap text-base"            >    
              <i className="ri-add-circle-line text-lg"></i>
              View recent reports
            </button>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/50 text-xs">
          <span>Scroll down</span>
          <i className="ri-arrow-down-line animate-bounce"></i>
        </div>
      </section>
    </>
  );
}
import { useState, useEffect } from 'react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [charCount, setCharCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    const form = e.currentTarget;
    const data = new URLSearchParams();
    data.append('name', (form.elements.namedItem('name') as HTMLInputElement).value);
    data.append('email', (form.elements.namedItem('email') as HTMLInputElement).value);
    data.append('subject', (form.elements.namedItem('subject') as HTMLInputElement).value);
    data.append('message', (form.elements.namedItem('message') as HTMLTextAreaElement).value);
    try {
      await fetch('https://readdy.ai/api/form/d7bgtcs9quqsda8uf3v0', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: data.toString(),
      });
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const contactInfo = [
    { icon: 'ri-phone-line', label: 'Phone', value: '+63 961 193 1725', sub: 'Mon–Fri, 8AM–5PM' },
    { icon: 'ri-mail-line', label: 'Email', value: 'hello@boholfixit.ph', sub: 'We reply within 24 hours' },
    { icon: 'ri-map-pin-line', label: 'Office', value: 'Bohol Provincial Capitol', sub: 'Tagbilaran City, Bohol 6300' },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden bg-white dark:bg-neutral-950 transition-colors duration-700">
      {/* Animated Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50/80 via-white to-blue-50/80 dark:from-slate-900/80 dark:via-neutral-950 dark:to-slate-900/80 transition-all duration-1000"></div>
        <div className={`absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-[#E8533A]/10 to-transparent rounded-full blur-3xl transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animation: 'pulse-slow 4s ease-in-out infinite' }}></div>
        <div className={`absolute bottom-40 right-20 w-96 h-96 bg-gradient-to-l from-blue-100/30 dark:from-slate-800/40 to-transparent rounded-full blur-3xl transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animation: 'pulse-slow 4s ease-in-out 0.5s infinite' }}></div>
        <div className={`absolute top-1/2 left-1/4 w-64 h-64 bg-gradient-to-b from-[#E8533A]/5 to-transparent rounded-full blur-xl transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animation: 'float 6s ease-in-out infinite' }}></div>
      </div>

      {/* Header Section */}
      <div className={`relative bg-white/50 dark:bg-neutral-900/50 backdrop-blur-2xl border-b border-white/30 dark:border-neutral-800/50 px-6 md:px-10 py-16 z-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#E8533A] bg-[#E8533A]/5 dark:bg-[#E8533A]/20 px-4 py-2 rounded-full border border-[#E8533A]/20 transition-all duration-700 hover:scale-105 hover:shadow-lg hover:shadow-[#E8533A]/20 cursor-default">
            Get in Touch
          </span>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-neutral-900 dark:from-white dark:via-gray-100 dark:to-white bg-clip-text text-transparent mt-6 mb-4 font-[Poppins] leading-tight transition-all duration-1000">
            Contact Us
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed transition-all duration-1000 delay-100">
            Have questions, suggestions, or need help? We'd love to hear from you. Reach out and let's make Bohol better together.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          
          {/* Contact Info + Map */}
          <div className="space-y-6 lg:sticky lg:top-24 lg:h-fit">
            {contactInfo.map((info, index) => (
              <div 
                key={info.label}
                className={`group bg-white/60 dark:bg-neutral-800/60 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-neutral-700/40 p-8 flex items-start gap-4 hover:shadow-2xl hover:shadow-white/20 dark:hover:shadow-neutral-900/30 transition-all duration-500 ease-out hover:-translate-y-2 hover:bg-white/80 dark:hover:bg-neutral-800/80 hover:border-white/60 dark:hover:border-neutral-600/60 hover:backdrop-blur-2xl cursor-pointer ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ 
                  transitionDelay: `${index * 100 + 200}ms`,
                  backdropFilter: 'blur(12px)'
                }}
              >
                <div className="w-14 h-14 flex items-center justify-center bg-gradient-to-br from-[#E8533A] to-red-600 rounded-2xl flex-shrink-0 shadow-lg group-hover:scale-110 group-hover:shadow-2xl group-hover:shadow-[#E8533A]/40 transition-all duration-500 ease-out">
                  <i className={`${info.icon} text-xl text-white drop-shadow-md group-hover:scale-125 transition-transform duration-500`}></i>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-2 group-hover:text-[#E8533A] transition-all duration-500 ease-out">{info.label}</p>
                  <p className="text-lg font-bold text-gray-900 dark:text-white truncate group-hover:text-[#E8533A] transition-all duration-500 ease-out">{info.value}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 leading-relaxed group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-all duration-500">{info.sub}</p>
                </div>
              </div>
            ))}
            
            {/* Interactive Map Section */}
            <div className={`bg-white/60 dark:bg-neutral-800/60 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-neutral-700/40 overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-white/30 dark:hover:shadow-neutral-900/40 transition-all duration-500 ease-out hover:-translate-y-1 hover:border-white/60 dark:hover:border-neutral-600/60 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
              style={{ 
                transitionDelay: '500ms',
                backdropFilter: 'blur(12px)'
              }}
            >
              <div className="h-64 md:h-72 lg:h-80 w-full relative group">
                <iframe
                  title="Bohol Provincial Capitol Location"
                  /* This URL uses the 'search' view which forces a Red Pin to appear on the Capitol */
                  src="https://maps.google.com/maps?q=Bohol%20Provincial%20Capitol,%20Tagbilaran%20City&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full rounded-2xl transition-all duration-500 group-hover:scale-105"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent pointer-events-none rounded-2xl"></div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className={`lg:col-span-2 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            style={{ transitionDelay: '300ms' }}
          >
            {submitted ? (
              <div className="bg-gradient-to-br from-green-50/80 to-emerald-50/80 dark:from-green-900/20 dark:to-emerald-900/20 backdrop-blur-xl border border-green-100/50 dark:border-green-800/50 rounded-3xl p-12 flex flex-col items-center justify-center text-center min-h-[500px] shadow-2xl shadow-green-100/50 dark:shadow-green-900/20 transition-all duration-1000 ease-out animate-slide-in">
                <div className="w-20 h-20 flex items-center justify-center bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900/40 dark:to-emerald-900/40 rounded-2xl mb-6 shadow-lg animate-bounce animation-delay-100">
                  <i className="ri-checkbox-circle-fill text-3xl text-green-500 dark:text-green-400 drop-shadow-lg"></i>
                </div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-green-800 to-emerald-800 dark:from-green-300 dark:to-emerald-300 bg-clip-text text-transparent mb-4 font-[Poppins] transition-all duration-700">
                  Thank You!
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-8 max-w-lg transition-all duration-700">
                  Your message has been sent successfully! We'll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-gradient-to-r from-[#E8533A] to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-105 whitespace-nowrap text-base cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} data-readdy-form className="bg-white/60 dark:bg-neutral-800/60 backdrop-blur-xl rounded-3xl border border-white/40 dark:border-neutral-700/40 p-10 flex flex-col gap-8 shadow-2xl shadow-white/20 dark:shadow-neutral-900/30 hover:shadow-3xl hover:shadow-white/30 dark:hover:shadow-neutral-900/40 transition-all duration-700 ease-out hover:-translate-y-1 hover:border-white/60 dark:hover:border-neutral-600/60 group"
                style={{ backdropFilter: 'blur(16px)' }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="transition-all duration-700 ease-out hover:translate-y-[-2px]">
                    <label className="block text-sm font-semibold text-gray-800 dark:text-gray-200 mb-3 transition-colors duration-500">Full Name <span className="text-red-500">*</span></label>
                    <input 
                      name="name" 
                      type="text" 
                      required 
                      placeholder="Enter your full name" 
                      className="w-full border-2 border-gray-200/50 dark:border-neutral-600/50 bg-white/70 dark:bg-neutral-700/70 backdrop-blur-sm rounded-2xl px-5 py-4 text-sm text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-[#E8533A]/70 focus:ring-4 focus:ring-[#E8533A]/20 transition-all duration-300 ease-out hover:border-gray-300 dark:hover:border-neutral-500 hover:shadow-lg shadow-sm"
                    />
                  </div>
                  <div className="transition-all duration-700 ease-out hover:translate-y-[-2px]">
                    <label className="block text-sm font-semibold text-gray-800 dark:text-gray-200 mb-3 transition-colors duration-500">Email Address <span className="text-red-500">*</span></label>
                    <input 
                      name="email" 
                      type="email" 
                      required 
                      placeholder="your@email.com" 
                      className="w-full border-2 border-gray-200/50 dark:border-neutral-600/50 bg-white/70 dark:bg-neutral-700/70 backdrop-blur-sm rounded-2xl px-5 py-4 text-sm text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-[#E8533A]/70 focus:ring-4 focus:ring-[#E8533A]/20 transition-all duration-300 ease-out hover:border-gray-300 dark:hover:border-neutral-500 hover:shadow-lg shadow-sm"
                    />
                  </div>
                </div>
                
                <div className="transition-all duration-700 ease-out hover:translate-y-[-2px]">
                  <label className="block text-sm font-semibold text-gray-800 dark:text-gray-200 mb-3 transition-colors duration-500">Subject <span className="text-red-500">*</span></label>
                  <input 
                    name="subject" 
                    type="text" 
                    required 
                    placeholder="What's this about?" 
                    className="w-full border-2 border-gray-200/50 dark:border-neutral-600/50 bg-white/70 dark:bg-neutral-700/70 backdrop-blur-sm rounded-2xl px-5 py-4 text-sm text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-[#E8533A]/70 focus:ring-4 focus:ring-[#E8533A]/20 transition-all duration-300 ease-out hover:border-gray-300 dark:hover:border-neutral-500 hover:shadow-lg shadow-sm"
                  />
                </div>
                
                <div className="transition-all duration-700 ease-out hover:translate-y-[-2px]">
                  <label className="block text-sm font-semibold text-gray-800 dark:text-gray-200 mb-3 transition-colors duration-500">Your Message <span className="text-red-500">*</span></label>
                  <textarea
                    name="message" 
                    required 
                    rows={6} 
                    maxLength={500}
                    placeholder="Tell us more about your inquiry..."
                    className="w-full border-2 border-gray-200/50 dark:border-neutral-600/50 bg-white/70 dark:bg-neutral-700/70 backdrop-blur-sm rounded-2xl px-5 py-4 text-sm text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-[#E8533A]/70 focus:ring-4 focus:ring-[#E8533A]/20 transition-all duration-300 ease-out hover:border-gray-300 dark:hover:border-neutral-500 hover:shadow-lg shadow-sm resize-vertical min-h-[120px]"
                    onChange={(e) => setCharCount(e.target.value.length)}
                  />
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-right transition-all duration-500">{charCount}/500</p>
                </div>
                
                <button
                  type="submit" 
                  disabled={submitting}
                  className="group w-full bg-gradient-to-r from-[#E8533A] to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold py-5 px-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 ease-out hover:-translate-y-1 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:translate-y-0 flex items-center justify-center gap-3 text-lg relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>
                  {submitting ? (
                    <>
                      <i className="ri-loader-4-line animate-spin text-lg relative z-10"></i>
                      <span className="relative z-10">Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <i className="ri-send-plane-fill text-lg relative z-10 group-hover:translate-x-1 transition-transform duration-500"></i>
                      <span className="relative z-10 group-hover:translate-x-0.5 transition-transform duration-500">Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        .animate-pulse-slow {
          animation: pulse-slow 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        @keyframes slide-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-in {
          animation: slide-in 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }
        @keyframes bounce-smooth {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .animate-bounce {
          animation: bounce-smooth 2s ease-in-out infinite;
        }
        .animation-delay-100 {
          animation-delay: 0.1s;
        }
      `}</style>
    </div>
  );
}
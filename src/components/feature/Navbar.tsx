import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDarkMode } from '@/hooks/useDarkMode';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';
import LoginForm from '@/pages/home/components/LoginForm';

export default function Navbar() {
  const location = useLocation();
  const { dark, toggle } = useDarkMode();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [authMessage, setAuthMessage] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/issues', label: 'Issues' },
    { to: '/map', label: 'Map' },
    { to: '/contact', label: 'Contact' },
    ...(user ? [{ to: '/dashboard', label: 'Dashboard' }] : []),
  ];

  const handleReportClick = () => {
    if (!user) {
      setAuthMessage('You must login first to report an issue.');
      setIsAuthModalOpen(true);
    } else {
      navigate('/report');
    }
    setMenuOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHomePage = location.pathname === '/';
  
  const navBg = (isHomePage && !scrolled)
    ? 'bg-transparent backdrop-blur-md'
    : dark
    ? 'bg-gray-900/80 backdrop-blur-lg border-b border-gray-800 shadow-sm'
    : 'bg-white/40 backdrop-blur-lg border-b border-white/20 shadow-sm';

  const textColor = dark ? 'text-gray-100' : 'text-gray-900';
  const linkColor = dark ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-900';

  const handleNavClick = () => {
    setMenuOpen(false);
    setIsProfileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <nav className={`sticky top-0 z-50 transition-all duration-500 ${navBg}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* LOGO */}
            <Link to="/" className="flex items-center gap-2 group" onClick={handleNavClick}>
              <div className="w-8 h-8 bg-[#E8533A] rounded-lg flex items-center justify-center shadow-lg shadow-red-500/20 group-hover:rotate-6 transition-transform">
                <i className="ri-map-pin-2-fill text-white text-base"></i>
              </div>
              <span className={`${textColor} font-black text-lg tracking-tight font-[Poppins]`}>
                Bohol<span className="text-[#E8533A]">FixIt</span>
              </span>
            </Link>

            {/* CENTER: DESKTOP NAV */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={handleNavClick}
                  className={`text-[13px] font-bold px-3 py-2 rounded-lg transition-all
                    ${location.pathname === link.to ? 'text-[#E8533A]' : linkColor}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* RIGHT SECTION */}
            <div className="flex items-center">
              
              <div className="flex items-center gap-3.5 mr-5 pr-5 border-r border-gray-200/50 dark:border-gray-800 h-5">
                <button
                  onClick={toggle}
                  className="text-gray-400 hover:text-[#E8533A] dark:hover:text-white transition-colors"
                >
                  <i className={`ri-${dark ? 'sun-line' : 'moon-line'} text-[17px]`}></i>
                </button>

                {!user ? (
                  <button
                    onClick={() => { setAuthMessage(''); setIsAuthModalOpen(true); }}
                    className="text-[11px] font-bold text-gray-500 hover:text-[#E8533A] uppercase tracking-tighter transition-colors"
                  >
                    Login
                  </button>
                ) : (
                  // ✅ FIXED: Relative wrapper to contain the absolute dropdown properly
                  <div className="relative flex items-center h-full" ref={dropdownRef}>
                    <button
                      onClick={() => setIsProfileOpen(!isProfileOpen)}
                      className="flex items-center gap-2 focus:outline-none"
                    >
                      <div className="w-7 h-7 rounded-full border border-gray-200 dark:border-gray-700 overflow-hidden bg-gray-100 flex items-center justify-center shadow-sm">
                        {user?.user_metadata?.avatar_url ? (
                          <img src={user.user_metadata.avatar_url} className="w-full h-full object-cover" />
                        ) : (
                          <i className="ri-user-3-line text-[14px] text-gray-400"></i>
                        )}
                      </div>
                      <i className={`ri-arrow-down-s-line text-xs transition-transform duration-200 ${isProfileOpen ? 'rotate-180' : ''} text-gray-400`}></i>
                    </button>

                    {/* ✅ DROPDOWN: Fixed positioning */}
                    {isProfileOpen && (
                      <div className="absolute right-0 top-[calc(100%+16px)] w-56 bg-white dark:bg-gray-950 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-800 py-2 animate-in fade-in slide-in-from-top-2 duration-200 ring-1 ring-black/5 z-[100]">
                        
                        {/* Header sa Dropdown */}
                        <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800 mb-1">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-[#E8533A] flex items-center justify-center text-xs font-black text-white overflow-hidden">
                              {user?.user_metadata?.avatar_url ? (
                                <img src={user.user_metadata.avatar_url} className="w-full h-full object-cover" />
                              ) : (
                                user.email?.charAt(0).toUpperCase()
                              )}
                            </div>
                            <div className="flex-1 min-w-0 text-left">
                              <p className="text-[11px] font-black truncate dark:text-white uppercase tracking-tight leading-none mb-1">
                                {user?.user_metadata?.full_name || 'Fixer User'}
                              </p>
                              <p className="text-[9px] font-medium truncate text-gray-400">
                                {user.email}
                              </p>
                            </div>
                          </div>
                        </div>
                        
                        {/* Action Links */}
                        <div className="px-1.5 space-y-0.5">
                          <Link 
                            to="/settings" 
                            onClick={handleNavClick} 
                            className="flex items-center gap-3 px-3 py-2 text-xs text-gray-600 dark:text-gray-300 hover:bg-[#E8533A]/10 hover:text-[#E8533A] font-bold rounded-xl transition"
                          >
                            <i className="ri-settings-3-line text-sm"></i>
                            Settings
                          </Link>
                          
                          <button 
                            onClick={async () => {
                              await supabase.auth.signOut();
                              setIsProfileOpen(false);
                              navigate('/');
                            }}
                            className="w-full flex items-center gap-3 px-3 py-2 text-xs text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 font-bold rounded-xl transition"
                          >
                            <i className="ri-logout-box-r-line text-sm"></i>
                            Log Out
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Final Action: Report Issue */}
              <button
                onClick={handleReportClick}
                className="hidden sm:flex items-center gap-1.5 bg-[#E8533A] text-white px-3.5 py-1.5 rounded-lg font-bold text-[11px] hover:scale-105 transition active:scale-95 shadow-md shadow-red-500/20"
              >
                <i className="ri-add-line text-sm"></i>
                <span className="hidden lg:inline uppercase">Report Issue</span>
              </button>

              {/* Mobile Toggle */}
              <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden ml-3 text-gray-400">
                <i className={`ri-${menuOpen ? 'close-fill' : 'menu-4-fill'} text-lg`}></i>
              </button>
            </div>
          </div>
        </div>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div className="md:hidden bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800">
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={handleNavClick}
                  className="flex items-center gap-4 p-4 rounded-xl text-sm font-bold text-gray-700 dark:text-gray-200"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 px-2">
                <button
                  onClick={handleReportClick}
                  className="w-full bg-[#E8533A] text-white py-3 rounded-xl font-bold text-sm shadow-xl"
                >
                  REPORT ISSUE
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {isAuthModalOpen && <LoginForm onSuccess={() => setIsAuthModalOpen(false)} message={authMessage} />}
    </>
  );
}
import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { useDarkMode } from '@/hooks/useDarkMode'; 
import { supabase } from '@/lib/supabase';

export default function Settings() {
  const { lang, setLang, t } = useLanguage();
  const { user } = useAuth();
  const { dark, toggle } = useDarkMode();
  
  const [displayName, setDisplayName] = useState(user?.user_metadata?.full_name || '');
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false); // Para sa loading sa pic

  // --- ADDED: UPLOAD IMAGE LOGIC ---
  const handleUploadAvatar = async (event: React.ChangeEvent<HTMLInputElement>) => {
    try {
      const file = event.target.files?.[0];
      if (!file) return;

      setIsUploading(true);

      // Himoon ang unique filename
      const fileExt = file.name.split('.').pop();
      const fileName = `${user?.id}-${Math.random()}.${fileExt}`;
      const filePath = `${fileName}`;

      // 1. I-upload sa Supabase Storage (Siguroha naay 'avatars' bucket ka)
      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      // 2. Kuhaa ang Public URL
      const { data: { publicUrl } } = supabase.storage
        .from('avatars')
        .getPublicUrl(filePath);

      // 3. I-update ang User Metadata
      const { error: updateError } = await supabase.auth.updateUser({
        data: { avatar_url: publicUrl }
      });

      if (updateError) throw updateError;

      alert("Profile picture updated!");
      window.location.reload(); // Refresh para makita ang bag-ong pic
    } catch (error: any) {
      alert("Error: " + error.message);
    } finally {
      setIsUploading(false);
    }
  };

  // 1. SAVE NAME LOGIC
  const handleSaveName = async () => {
    setIsSaving(true);
    const { error } = await supabase.auth.updateUser({
      data: { full_name: displayName }
    });

    if (error) {
      alert("Error: " + error.message);
    } else {
      alert("Naluwas na imong pangalan!");
    }
    setIsSaving(false);
  };

  // 2. DELETE ACCOUNT LOGIC
  const handleDeleteAccount = async () => {
    const confirmDelete = window.confirm("Sigurado ka? Ma-delete tanan imong reports ug account.");
    if (confirmDelete && user) {
      const { error } = await supabase.rpc('delete_user_account');
      if (error) {
        alert("Error deleting account: " + error.message);
      } else {
        await supabase.auth.signOut();
        window.location.href = '/';
      }
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-10 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <div className="max-w-2xl mx-auto space-y-6">
        
        {/* --- PROFILE HEADER SECTION --- */}
        <section className="relative overflow-hidden bg-white/60 dark:bg-gray-900/60 backdrop-blur-xl rounded-3xl border border-gray-100 dark:border-gray-800 p-8 shadow-sm mb-6 transition-all">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#E8533A]/10 rounded-full blur-3xl"></div>
          
          <div className="flex flex-col md:flex-row items-center gap-6 relative z-10">
            {/* AVATAR WITH CAMERA ICON */}
            <div className="relative group">
              <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-[#E8533A] to-orange-400 shadow-xl shadow-red-500/20 overflow-hidden">
                <div className="w-full h-full rounded-full bg-white dark:bg-gray-800 flex items-center justify-center text-3xl font-black text-[#E8533A]">
                  {isUploading ? (
                    <div className="animate-spin h-5 w-5 border-2 border-[#E8533A] border-t-transparent rounded-full"></div>
                  ) : user?.user_metadata?.avatar_url ? (
                    <img src={user.user_metadata.avatar_url} className="w-full h-full object-cover rounded-full" />
                  ) : (
                    user?.email?.charAt(0).toUpperCase()
                  )}
                </div>
              </div>
              {/* HIDDEN INPUT FOR FILE */}
              <label className="absolute bottom-0 right-0 w-8 h-8 bg-white dark:bg-gray-700 rounded-full shadow-md border border-gray-100 dark:border-gray-600 flex items-center justify-center text-[#E8533A] cursor-pointer hover:scale-110 transition-transform">
                <i className="ri-camera-3-line text-sm"></i>
                <input type="file" className="hidden" accept="image/*" onChange={handleUploadAvatar} disabled={isUploading} />
              </label>
            </div>

            <div className="text-center md:text-left flex-1">
              <h2 className="text-2xl font-black text-gray-900 dark:text-white leading-none mb-1">
                {user?.user_metadata?.full_name || 'Boholano Fixer'}
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-3 font-medium">{user?.email}</p>
              <div className="flex flex-wrap justify-center md:justify-start gap-2">
                <span className="px-3 py-1 bg-[#E8533A]/10 text-[#E8533A] text-[10px] font-black uppercase tracking-tighter rounded-full border border-[#E8533A]/20">
                  Citizen Reporter
                </span>
                <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 text-[10px] font-black uppercase tracking-tighter rounded-full border border-gray-200 dark:border-gray-700">
                  Joined {user?.created_at ? new Date(user.created_at).getFullYear() : '2024'}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* --- PERSONAL INFO (SAVE NAME) --- */}
        <section className="bg-white/60 dark:bg-gray-900/60 backdrop-blur-xl rounded-2xl border border-gray-100 dark:border-gray-800 p-6 shadow-sm">
          <h2 className="text-[10px] font-black text-[#E8533A] uppercase tracking-widest mb-4 italic">Update Profile</h2>
          <div className="flex gap-3">
            <input 
              type="text" 
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="flex-1 bg-gray-100/50 dark:bg-gray-800/50 border-none rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-[#E8533A] transition-all dark:text-white"
              placeholder="Display Name"
            />
            <button 
              disabled={isSaving}
              onClick={handleSaveName}
              className="bg-[#E8533A] text-white px-6 py-2.5 rounded-xl text-xs font-bold hover:scale-105 active:scale-95 transition-all shadow-lg shadow-red-500/20 disabled:opacity-50"
            >
              {isSaving ? '...' : 'Save'}
            </button>
          </div>
        </section>

        {/* --- THEME & LANGUAGE --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="bg-white/60 dark:bg-gray-900/60 backdrop-blur-xl rounded-2xl border border-gray-100 dark:border-gray-800 p-6 shadow-sm">
            <h2 className="text-[10px] font-black text-[#E8533A] uppercase tracking-widest mb-4 italic">Language</h2>
            <div className="flex p-1 bg-gray-100/50 dark:bg-gray-800/50 rounded-xl gap-1">
              <button 
                onClick={() => setLang('en')}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${lang === 'en' ? 'bg-white dark:bg-gray-700 shadow-sm text-[#E8533A]' : 'text-gray-500'}`}
              >English</button>
              <button 
                onClick={() => setLang('bis')}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${lang === 'bis' ? 'bg-white dark:bg-gray-700 shadow-sm text-[#E8533A]' : 'text-gray-500'}`}
              >Bisaya</button>
            </div>
          </section>

          <section className="bg-white/60 dark:bg-gray-900/60 backdrop-blur-xl rounded-2xl border border-gray-100 dark:border-gray-800 p-6 shadow-sm">
            <h2 className="text-[10px] font-black text-[#E8533A] uppercase tracking-widest mb-4 italic">Theme</h2>
            <button 
              onClick={toggle}
              className="w-full flex items-center justify-between p-3 bg-gray-100/50 dark:bg-gray-800/50 rounded-xl hover:bg-gray-200/50 dark:hover:bg-gray-800 transition-all"
            >
              <span className="text-xs font-bold text-gray-600 dark:text-gray-300">{dark ? 'Dark Mode' : 'Light Mode'}</span>
              <i className={`ri-${dark ? 'moon-fill' : 'sun-fill'} text-[#E8533A]`}></i>
            </button>
          </section>
        </div>

        {/* --- DANGER ZONE --- */}
        <section className="bg-red-50/50 dark:bg-red-500/5 border border-red-100 dark:border-red-900/30 rounded-2xl p-6">
          <h2 className="text-[10px] font-black text-red-600 dark:text-red-400 uppercase tracking-widest mb-4 italic">Danger Zone</h2>
          <button 
            onClick={handleDeleteAccount}
            className="w-full py-4 bg-red-600 text-white rounded-2xl text-xs font-bold shadow-lg hover:bg-red-700 transition-all active:scale-[0.98]"
          >
            DELETE ACCOUNT PERMANENTLY
          </button>
          <p className="text-[9px] text-red-400 mt-3 text-center uppercase font-bold tracking-tighter italic">Warning: Ma-delete tanan imong files ug reports.</p>
        </section>

      </div>
    </div>
  );
}
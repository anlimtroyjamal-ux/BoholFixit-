import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useNavigate, Link } from 'react-router-dom'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setError(error.message)
    } else {
      navigate('/admin/dashboard')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-[#0F0A0A] flex flex-col items-center justify-center p-6 relative font-sans overflow-hidden">
      
      {/* 🔴 BACK TO MAIN SITE LINK (Upper Left) */}
      <Link 
        to="/" 
        className="absolute top-8 left-8 flex items-center gap-2 text-orange-500 font-bold text-sm hover:text-orange-400 transition-all group z-10"
      >
        <span className="bg-orange-950/50 p-2 rounded-full group-hover:bg-orange-900 transition-colors border border-orange-500/20">
          ←
        </span>
        Back to Main Site
      </Link>

      {/* Red-Orange Decorative Background Blobs */}
      <div className="absolute top-[-10%] right-[-5%] w-80 h-80 bg-orange-900/20 blur-[100px] rounded-full -z-0"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-80 h-80 bg-red-900/10 blur-[100px] rounded-full -z-0"></div>

      <div className="w-full max-w-md bg-[#1A1414] p-10 rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-white/5 relative z-10">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-serif font-bold text-orange-500 italic">
            Bohol <span className="text-stone-100">FixIt</span>
          </h1>
          <p className="text-stone-500 text-sm mt-2">Sign in to manage the issues.</p>
        </header>

        <form onSubmit={handleLogin} className="space-y-6">
          {error && (
            <div className="bg-red-950/30 text-red-400 text-xs p-4 rounded-2xl border border-red-900/50 font-medium">
              {error}
            </div>
          )}

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-stone-500 ml-4">Admin Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-6 py-4 bg-[#0F0A0A] border border-white/5 rounded-full focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500/50 transition-all text-sm text-stone-200"
              placeholder="admin@boholfixit.com"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-stone-500 ml-4">Secure Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-6 py-4 bg-[#0F0A0A] border border-white/5 rounded-full focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500/50 transition-all text-sm text-stone-200"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-orange-600 text-white rounded-full font-bold text-sm shadow-xl shadow-orange-900/20 hover:bg-orange-500 transition-all active:scale-[0.98] disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : 'Access Dashboard'}
          </button>
        </form>

        <footer className="mt-10 text-center">
          <p className="text-[10px] text-stone-600 uppercase tracking-widest font-medium">
            BoholFixit System &copy; 2026
          </p>
        </footer>
      </div>
    </div>
  )
}
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../../lib/supabase'

interface AuthFormProps {
  onSuccess?: () => void;
  message?: string; // ✅ ADDED: Para mawala na ang error sa Navbar
}

export default function LoginForm({ onSuccess, message }: AuthFormProps) { // ✅ Gidawat na ang message diri
  const [step, setStep] = useState<'form' | 'otp'>('form') 
  const [otp, setOtp] = useState('')
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const [timer, setTimer] = useState(0);
  const [resending, setResending] = useState(false);

  useEffect(() => {
    let interval: any;
    if (timer > 0) {
      interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleResendOtp = async () => {
    setResending(true);
    const { error: err } = await supabase.auth.signInWithOtp({ email });
    if (!err) {
      setTimer(60);
      alert("Bag-ong code ang gipadala!");
    }
    setResending(false);
  };

  const handleGoogleLogin = async () => {
    const { error: err } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin + '/dashboard' }
    });
    if (err) setError(err.message);
  };

  const navigate = useNavigate()

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && onSuccess) onSuccess();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onSuccess]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    if (loading) return
    setLoading(true)
    setError('')

    try {
      if (isLogin) {
        const { error: err } = await supabase.auth.signInWithPassword({ email, password })
        if (err) throw err
        if (onSuccess) onSuccess();
        navigate('/dashboard')
      } else {
        const { data, error: err } = await supabase.auth.signUp({
          email, 
          password,
          options: { data: { full_name: fullName } }
        })
        if (err) throw err
        if (data.user && data.user.identities && data.user.identities.length === 0) {
          setError("Kini nga email nagamit na. Palihog pag-login.")
          setLoading(false)
          return
        }
        setStep('otp') 
        setTimer(60); 
      }
    } catch (err: any) {
      setError(err.message || "Naay nahitabong sipyat. Suwayi usab.")
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    if (loading) return
    setLoading(true)
    setError('')

    try {
      const { error: err } = await supabase.auth.verifyOtp({
        email,
        token: otp.trim(),
        type: 'signup'
      })
      if (err) throw err
      if (onSuccess) onSuccess();
      navigate('/dashboard')
    } catch (err: any) {
      setError("Sayop ang code o na-expire na. Palihog suwayi usab.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div 
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 cursor-pointer"
      onClick={() => { if (onSuccess) onSuccess(); }}
    >
      <div 
        className="relative w-full max-w-md bg-white dark:bg-[#1a1f2e] p-8 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-800 cursor-default"
        onClick={(e) => e.stopPropagation()} 
      >
        <button 
          type="button"
          onClick={() => { if (onSuccess) onSuccess(); }}
          className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center bg-gray-100 dark:bg-gray-800/80 text-gray-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 transition-all z-[999999] cursor-pointer"
        >
          <i className="ri-close-line text-2xl font-bold pointer-events-none"></i>
        </button>

        {step === 'otp' ? (
          // OTP UI (SAME AS BEFORE)
          <div className="animate-in fade-in zoom-in-95 duration-300">
            <div className="text-center mb-8 mt-2 pointer-events-none">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-50 dark:bg-green-900/20 rounded-2xl mb-4 transform rotate-3">
                <i className="ri-mail-check-line text-3xl text-green-500"></i>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Check Your Email</h2>
              <p className="text-sm text-gray-500 mt-2">
                We sent a 6-digit code to <br/><span className="font-semibold text-gray-700 dark:text-gray-300">{email}</span>
              </p>
            </div>

            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-600 dark:text-gray-400 ml-1">Verification Code</label>
                <input
                  type="text"
                  placeholder="123456"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl outline-none focus:ring-2 focus:ring-[#E8533A] dark:text-white text-center text-2xl tracking-[0.5em] font-mono"
                  required
                />
              </div>

              {error && (
                <p className="text-red-500 text-xs bg-red-50 dark:bg-red-900/20 p-2 rounded-lg border border-red-100 dark:border-red-900/30 text-center">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading || otp.length < 6}
                className="w-full py-3.5 mt-2 bg-[#E8533A] hover:bg-[#d64530] text-white font-bold rounded-xl shadow-lg transition-all active:scale-95 disabled:opacity-50"
              >
                {loading ? 'Verifying...' : 'Verify Account'}
              </button>

              <div className="text-center mt-4">
                {timer > 0 ? (
                  <p className="text-xs text-gray-500 uppercase tracking-widest">Resend in {timer}s</p>
                ) : (
                  <button 
                    type="button"
                    onClick={handleResendOtp}
                    disabled={resending}
                    className="text-[#E8533A] text-xs font-bold uppercase tracking-widest hover:underline"
                  >
                    {resending ? 'Sending...' : 'Resend Code'}
                  </button>
                )}
              </div>
            </form>
          </div>
        ) : (
          <div className="animate-in fade-in zoom-in-95 duration-300">
            {/* ✅ ADDED: Message UI - Makita na diri kung ngano gapa-login ka */}
            {message && (
              <div className="mb-6 p-3 rounded-xl bg-orange-50 dark:bg-orange-500/10 border border-orange-100 dark:border-orange-500/20 flex items-center gap-3">
                <i className="ri-information-fill text-orange-500 text-xl"></i>
                <p className="text-[11px] font-bold text-orange-600 dark:text-orange-400 uppercase tracking-tight">
                  {message}
                </p>
              </div>
            )}

            <div className="text-center mb-8 mt-2 pointer-events-none">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-red-50 dark:bg-red-900/20 rounded-2xl mb-4 transform rotate-3">
                <i className={`text-3xl text-[#E8533A] ${isLogin ? 'ri-shield-user-line' : 'ri-user-add-line'}`}></i>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {isLogin ? 'Welcome Back' : 'Create Account'}
              </h2>
            </div>

            <form onSubmit={handleAuth} className="space-y-4">
              {!isLogin && (
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-gray-600 dark:text-gray-400 ml-1">Full Name</label>
                  <input
                    type="text"
                    placeholder="Juan Dela Cruz"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl outline-none focus:ring-2 focus:ring-[#E8533A] dark:text-white"
                    required={!isLogin}
                  />
                </div>
              )}

              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-600 dark:text-gray-400 ml-1">Email</label>
                <input
                  type="email"
                  placeholder="email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl outline-none focus:ring-2 focus:ring-[#E8533A] dark:text-white"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-600 dark:text-gray-400 ml-1">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl outline-none focus:ring-2 focus:ring-[#E8533A] dark:text-white"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#E8533A]"
                  >
                    <i className={showPassword ? 'ri-eye-off-line' : 'ri-eye-line'}></i>
                  </button>
                </div>
              </div>

              {error && (
                <p className="text-red-500 text-xs bg-red-50 dark:bg-red-900/20 p-2 rounded-lg border border-red-100 dark:border-red-900/30">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 mt-2 bg-[#E8533A] hover:bg-[#d64530] text-white font-bold rounded-xl shadow-lg transition-all active:scale-95 disabled:opacity-50"
              >
                {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account')}
              </button>

              <div className="flex items-center gap-4 my-4">
                <div className="h-[1px] bg-gray-200 dark:bg-gray-700 flex-1"></div>
                <span className="text-[10px] font-black text-gray-400 uppercase">OR</span>
                <div className="h-[1px] bg-gray-200 dark:bg-gray-700 flex-1"></div>
              </div>

              <button
                type="button"
                onClick={handleGoogleLogin}
                className="w-full py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-white font-bold rounded-xl flex items-center justify-center gap-3 transition-all hover:bg-gray-50 dark:hover:bg-gray-700 shadow-sm"
              >
                <img src="https://www.svgrepo.com/show/355037/google.svg" className="w-5 h-5" alt="Google" />
                Continue with Google
              </button>
            </form>

            <p className="text-center mt-6 text-sm text-gray-500">
              {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
              <button
                type="button"
                onClick={() => { setIsLogin(!isLogin); setError(''); }}
                className="text-[#E8533A] font-bold hover:underline cursor-pointer"
              >
                {isLogin ? 'Sign up' : 'Login'}
              </button>
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
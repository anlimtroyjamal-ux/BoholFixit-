import { useState } from 'react'
import { supabase } from '../../lib/supabase'
import { useNavigate } from 'react-router-dom'

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        })

        if (error) throw error
        navigate('/dashboard')
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
        })

        if (error) throw error

        alert('Check your email for confirmation!')
        setIsLogin(true)
      }
    } catch (err: any) {
      setError(err.message)
    }

    setLoading(false)
  }

  /* Floating input (clean Stripe style) */
  const Input = ({
    type,
    value,
    onChange,
    label,
  }: any) => (
    <div className="relative">
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder=" "
        className="peer w-full px-4 pt-5 pb-2 rounded-xl border bg-white/60 backdrop-blur focus:outline-none focus:ring-2 focus:ring-red-400"
      />
      <label className="absolute left-4 top-2 text-xs text-gray-500 transition-all
        peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm
        peer-focus:top-2 peer-focus:text-xs">
        {label}
      </label>
    </div>
  )

  return (
    <div className="min-h-screen flex items-center justify-center px-4
      bg-gradient-to-br from-slate-100 via-blue-100 to-indigo-200">

      {/* background glow */}
      <div className="absolute w-96 h-96 bg-red-400/20 blur-3xl rounded-full top-10 left-10" />
      <div className="absolute w-96 h-96 bg-blue-400/20 blur-3xl rounded-full bottom-10 right-10" />

      <div className="w-full max-w-md">

        {/* CARD */}
        <div className="backdrop-blur-xl bg-white/30 border border-white/30 shadow-2xl rounded-2xl p-6">

          {/* TITLE */}
          <h1 className="text-2xl font-bold text-center text-gray-900 mb-1">
            Welcome
          </h1>
          <p className="text-sm text-center text-gray-600 mb-5">
            Sign in to continue
          </p>

          {/* TOGGLE */}
          <div className="flex bg-white/40 rounded-xl p-1 mb-6">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2 text-sm rounded-lg transition ${
                isLogin ? 'bg-white shadow text-black' : 'text-gray-500'
              }`}
            >
              Login
            </button>

            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2 text-sm rounded-lg transition ${
                !isLogin ? 'bg-white shadow text-black' : 'text-gray-500'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* FORM */}
          <form onSubmit={handleAuth} className="space-y-4">

            <Input
              type="email"
              label="Email"
              value={email}
              onChange={(e: any) => setEmail(e.target.value)}
            />

            <Input
              type="password"
              label="Password"
              value={password}
              onChange={(e: any) => setPassword(e.target.value)}
            />

            {error && (
              <p className="text-red-500 text-sm">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#E8533A] hover:bg-red-600 text-white py-3 rounded-xl font-semibold transition"
            >
              {loading ? 'Loading...' : isLogin ? 'Login' : 'Sign Up'}
            </button>

          </form>

          {/* SWITCH TEXT */}
          <p
            onClick={() => setIsLogin(!isLogin)}
            className="text-sm text-center mt-4 cursor-pointer text-blue-600"
          >
            {isLogin
              ? "Don't have an account? Sign up"
              : "Already have an account? Login"}
          </p>

        </div>
      </div>
    </div>
  )
}
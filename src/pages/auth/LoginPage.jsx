import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

const LoginPage = () => {
  const navigate = useNavigate()
  const [phoneNo, setPhoneNo] = useState('')
  const [countryCode, setCountryCode] = useState('+91')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const countryCodes = [
    { code: '+91', flag: '🇮🇳' },
    { code: '+1', flag: '🇺🇸' },
    { code: '+44', flag: '🇬🇧' },
    { code: '+971', flag: '🇦🇪' },
  ]

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 10)
    setPhoneNo(value)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!phoneNo || phoneNo.length !== 10) {
      setError('Please enter a valid 10-digit phone number')
      return
    }

    setLoading(true)
    try {
      // Call backend API
      const response = await fetch(
        `http://localhost:8080/api/v1/auth/login?phoneNo=${phoneNo}`,
        { method: 'POST', headers: { 'Content-Type': 'application/json' } }
      )
      const data = await response.json()

      if (data.success) {
        // Navigate to verify OTP page
        navigate('/verify-otp', { state: { phoneNo } })
      } else {
        setError(data.message || 'Failed to send OTP')
      }
    } catch (err) {
      setError('Cannot connect to server. Make sure backend is running on port 8080.')
      console.error('Login error:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="flex justify-between items-center w-full px-6 h-16 max-w-7xl mx-auto">
          <div className="text-2xl font-bold text-blue-900 flex items-center gap-2">
            <span>🏢</span> UrbanNexus
          </div>
          <button className="text-sm font-medium text-gray-600 hover:bg-gray-100 px-4 py-1 rounded-full">
            Support
          </button>
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center py-10 px-6">
        <section className="w-full max-w-[480px]">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-900 text-white mb-4">
                <span className="text-3xl">🏢</span>
              </div>
              <h1 className="text-3xl font-semibold text-blue-900 mb-2">
                Welcome to your Society Portal
              </h1>
              <p className="text-base text-gray-600">
                Enter your phone number to receive a secure login code
              </p>
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="text-sm font-medium text-gray-900 block mb-2">
                  Phone Number
                </label>
                <div className="flex gap-2">
                  <div className="relative">
                    <select
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="h-12 bg-gray-50 border border-gray-300 rounded-lg px-4 appearance-none cursor-pointer"
                    >
                      {countryCodes.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.flag} {c.code}
                        </option>
                      ))}
                    </select>
                  </div>
                  <input
                    type="tel"
                    value={phoneNo}
                    onChange={handlePhoneChange}
                    placeholder="98765 43210"
                    maxLength={10}
                    className="flex-1 h-12 bg-gray-50 border border-gray-300 rounded-lg px-4 focus:ring-2 focus:ring-blue-900 focus:border-blue-900 outline-none"
                    autoComplete="tel"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || phoneNo.length !== 10}
                className="w-full h-14 bg-blue-900 text-white font-medium rounded-lg hover:opacity-90 active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send OTP</span>
                    <span>→</span>
                  </>
                )}
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-gray-200 text-center">
              <p className="text-sm text-gray-600 mb-2">New to UrbanNexus?</p>
              <Link
                to="/register"
                className="text-sm font-medium text-blue-900 hover:underline"
              >
                Create an account
              </Link>
            </div>
          </div>

          <div className="mt-6 text-center">
            <p className="text-xs text-gray-500">
              Secure 256-bit encrypted authentication
            </p>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-gray-200 py-8 px-6">
        <div className="max-w-7xl mx-auto text-center text-xs text-gray-500">
          © 2024 UrbanNexus Society Management. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

export default LoginPage

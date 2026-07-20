import { useState, useRef, useEffect } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'

const VerifyOtpPage = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const phoneNo = location.state?.phoneNo || ''
  
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [timer, setTimer] = useState(60)
  const [canResend, setCanResend] = useState(false)
  
  const inputRefs = useRef([])

  useEffect(() => {
    if (!phoneNo) {
      navigate('/login')
    }
    // Focus first input
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus()
    }
  }, [phoneNo, navigate])

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer(t => t - 1), 1000)
      return () => clearInterval(interval)
    } else {
      setCanResend(true)
    }
  }, [timer])

  const handleChange = (index, value) => {
    if (value.length > 1) return
    if (!/^\d*$/.test(value)) return

    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)
    setError('')

    // Auto-focus next
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }

    // Auto-submit when complete
    if (index === 5 && value && newOtp.every(d => d)) {
      handleVerify(newOtp.join(''))
    }
  }

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (e) => {
    e.preventDefault()
    const paste = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (paste.length === 6) {
      const newOtp = paste.split('')
      setOtp(newOtp)
      inputRefs.current[5]?.focus()
      handleVerify(paste)
    }
  }

  const handleVerify = async (otpValue) => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch('http://localhost:8080/api/v1/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phoneNo, otp: otpValue })
      })
      const data = await response.json()

      if (data.success) {
        // Store user data
        if (data.data?.token) {
          localStorage.setItem('urban_nexus_token', data.data.token)
          localStorage.setItem('urban_nexus_user', JSON.stringify(data.data))
        }
        // Redirect based on role
        const role = data.data?.role
        if (role === 'RENTAL') navigate('/rental')
        else if (role === 'SOCIETY_MANAGER' || role === 'SOCIETY_OWNER') navigate('/manager')
        else if (role === 'SECURITY_GUARD') navigate('/security')
        else navigate('/login')
      } else {
        setError(data.message || 'Invalid OTP')
        setOtp(['', '', '', '', '', ''])
        inputRefs.current[0]?.focus()
      }
    } catch (err) {
      setError('Cannot connect to server')
      console.error('Verify error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleResend = async () => {
    if (!canResend) return
    setCanResend(false)
    setTimer(60)
    
    try {
      await fetch(`http://localhost:8080/api/v1/auth/login?phoneNo=${phoneNo}`, {
        method: 'POST'
      })
    } catch (err) {
      console.error('Resend error:', err)
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-green-50 p-6">
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full">
        <div className="text-center mb-6">
          <div className="text-5xl mb-2">🔐</div>
          <h1 className="text-2xl font-bold text-green-900 mb-2">Verify Your Identity</h1>
          <p className="text-gray-600">
            Enter the 6-digit code sent to +91 {phoneNo}
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={(e) => { e.preventDefault(); handleVerify(otp.join('')) }}>
          <div className="flex justify-between gap-2 mb-6">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                maxLength={1}
                inputMode="numeric"
                className="w-12 h-14 text-center text-2xl font-bold border-2 border-gray-300 rounded-lg focus:border-green-900 focus:outline-none"
              />
            ))}
          </div>

          <button
            type="submit"
            disabled={loading || otp.join('').length !== 6}
            className="w-full h-12 bg-green-900 text-white rounded-lg font-medium hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                <span>Verifying...</span>
              </>
            ) : (
              <span>Verify & Login</span>
            )}
          </button>
        </form>

        <div className="mt-6 flex flex-col items-center gap-2 text-sm">
          {!canResend ? (
            <p className="text-gray-500">Resend OTP in {timer}s</p>
          ) : (
            <button
              onClick={handleResend}
              className="text-green-900 hover:underline font-medium"
            >
              Resend OTP
            </button>
          )}
          <Link
            to="/login"
            className="text-gray-500 hover:text-green-900"
          >
            Change Phone Number
          </Link>
        </div>
      </div>
    </div>
  )
}

export default VerifyOtpPage

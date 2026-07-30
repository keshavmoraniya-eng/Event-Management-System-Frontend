const API_BASE_URL = 'http://localhost:8080/api/v1'
const TOKEN_KEY = 'urban_nexus_token'
const USER_KEY = 'urban_nexus_user'

// Simple auth service using fetch API (no axios needed)
export const authService = {
  // Send OTP
  sendOtp: async (phoneNo) => {
    const response = await fetch(`${API_BASE_URL}/auth/login?phoneNo=${phoneNo}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    })
    return await response.json()
  },

  // Resend OTP
  resendOtp: async (phoneNo) => {
    const response = await fetch(`${API_BASE_URL}/auth/login?phoneNo=${phoneNo}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    })
    return await response.json()
  },

  // Verify OTP
  verifyOtp: async (phoneNo, otp) => {
    const response = await fetch(`${API_BASE_URL}/auth/verify-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phoneNo, otp })
    })
    const data = await response.json()
    if (data.success && data.data?.token) {
      localStorage.setItem(TOKEN_KEY, data.data.token)
      localStorage.setItem(USER_KEY, JSON.stringify(data.data))
    }
    return data
  },

  // Register
  register: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    })
    return await response.json()
  },

  // Logout
  logout: () => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
    window.location.href = '/login'
  },

  // Get current user
  getCurrentUser: () => {
    const userJson = localStorage.getItem(USER_KEY)
    return userJson ? JSON.parse(userJson) : null
  },

  // Get token
  getToken: () => localStorage.getItem(TOKEN_KEY),

  // Check if logged in
  isLoggedIn: () => !!localStorage.getItem(TOKEN_KEY),

  // Get role
  getRole: () => {
    const user = authService.getCurrentUser()
    return user?.role || null
  }
}

export default authService

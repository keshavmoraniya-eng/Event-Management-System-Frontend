import { useState, useEffect, useRef } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const PendingApprovalPage = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const cardRef = useRef(null)

  // Get data from navigation state (passed from RegisterPage)
  const state = location.state || {}
  const formData = state.formData || {}

  // Default data if not passed
  const submissionData = {
    residentName: state.residentName || formData.fullName || 'John Doe',
    residentType: 'Rental Resident',
    buildingName: state.buildingName || 'Skyline Residency',
    unitNumber: state.unitNumber || `Building ${formData.building || 'A'}, Unit ${formData.apartmentNo || '101'}`,
    moveInDate: state.moveInDate || 'Oct 15, 2024',
    leaseTerm: state.leaseTerm || '12 Months',
    documents: state.documents || [
      { name: 'Rent_Agreement_Signed.pdf', icon: 'description' },
      { name: 'Govt_ID_Proof.jpeg', icon: 'badge' }
    ]
  }

  // 3D Card Tilt Effect
  useEffect(() => {
    const card = cardRef.current
    if (!card) return

    const handleMouseMove = (e) => {
      const { left, top, width, height } = card.getBoundingClientRect()
      const x = (e.clientX - left) / width
      const y = (e.clientY - top) / height

      card.style.transform = `perspective(1000px) rotateX(${(y - 0.5) * 2}deg) rotateY(${(x - 0.5) * -2}deg)`
    }

    const handleMouseLeave = () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)'
    }

    card.addEventListener('mousemove', handleMouseMove)
    card.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      card.removeEventListener('mousemove', handleMouseMove)
      card.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  const handleGoToLogin = () => {
    navigate('/login')
  }

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-surface shadow-sm sticky top-0 z-50">
        <div className="flex justify-between items-center w-full px-6 h-16 max-w-7xl mx-auto">
          <div className="text-2xl font-semibold font-bold text-primary">UrbanNexus</div>
          <div className="flex items-center gap-3">
            <span className="font-medium text-on-surface-variant">Support</span>
            <span className="material-symbols-outlined text-primary cursor-pointer">help_outline</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center px-6 py-16">
        <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-12 gap-6">

          {/* Left Column: Status Information */}
          <div className="md:col-span-7 flex flex-col justify-center space-y-10 order-2 md:order-1">
            <div className="space-y-3">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 text-xs font-semibold uppercase tracking-wider">
                <span 
                  className="material-symbols-outlined text-base mr-1" 
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  pending_actions
                </span>
                Verification In Progress
              </div>
              <h1 className="text-4xl font-bold text-primary leading-tight">
                Your application is in safe hands.
              </h1>
              <p className="text-lg text-on-surface-variant max-w-lg">
                Thank you for registering with UrbanNexus. Your profile has been sent to the{' '}
                <span className="font-bold text-primary">Society Manager</span> for verification. 
                This typically takes 24-48 hours.
              </p>
            </div>

            {/* Progress Tracker */}
            <div className="bg-gray-100 p-6 rounded-xl border border-gray-200 space-y-6">
              <div className="flex items-start gap-6">
                
                {/* Vertical Timeline */}
                <div className="flex flex-col items-center">
                  {/* Step 1: Completed */}
                  <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center">
                    <span className="material-symbols-outlined text-sm">check</span>
                  </div>
                  <div className="w-0.5 h-12 bg-primary"></div>
                  
                  {/* Step 2: Active */}
                  <div className="w-8 h-8 rounded-full border-2 border-primary flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                  </div>
                  <div className="w-0.5 h-12 bg-gray-300"></div>
                  
                  {/* Step 3: Pending */}
                  <div className="w-8 h-8 rounded-full border-2 border-gray-300 flex items-center justify-center text-gray-400">
                    <span className="material-symbols-outlined text-sm">lock</span>
                  </div>
                </div>

                {/* Step Labels */}
                <div className="flex-grow pt-1 space-y-8">
                  <div>
                    <h3 className="text-sm font-medium text-primary">Application Submitted</h3>
                    <p className="text-xs text-on-surface-variant">
                      Profile data and documents uploaded successfully.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-primary">Manager Verification</h3>
                    <p className="text-xs text-on-surface-variant">
                      Authenticating tenancy agreement and KYC details.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-400">Dashboard Access</h3>
                    <p className="text-xs text-on-surface-variant">
                      Full feature set will be unlocked post-approval.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-6">
              <button
                disabled
                className="bg-blue-900 text-white px-16 py-4 rounded-lg text-sm font-medium flex items-center justify-center gap-2 opacity-60 cursor-not-allowed"
              >
                Go to Dashboard
                <span className="material-symbols-outlined">lock</span>
              </button>
              <button
                onClick={handleGoToLogin}
                className="border border-blue-900 text-blue-900 px-16 py-4 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors"
              >
                View Profile Only
              </button>
            </div>
          </div>

          {/* Right Column: Summary Card */}
          <div className="md:col-span-5 order-1 md:order-2">
            <div 
              ref={cardRef}
              className="bg-white rounded-xl shadow-lg p-6 space-y-6 border border-gray-200 transition-transform duration-200"
              style={{
                boxShadow: '0 0 40px rgba(22, 163, 74, 0.1)',
                transition: 'transform 0.2s ease-out'
              }}
            >
              {/* Image Header */}
              <div className="h-40 rounded-lg overflow-hidden relative">
                <div 
                  className="w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuClgwiYqkMhKRZOaGATP1htwp8smDuqxvtrw2lGfpq9zretOGsQmuzQYSAZACEO7gcedg--B6RVFWJC2E5Rrmcef-zAe66va4egxZoRucc5pSOTYMvdoNqpInjyyU7WXcsC6JfLUJpSRtyQdr08VamMCj-DsoVIbqncr8ZPgma1BLOfMCGFTh__MPGyDlmEroK4R8f3yTLJizC9rIazuUyQrunx5UscM4pvuN_KYJr8j6fLjwxLsrCd_qpuGOAQtiydkLF5o5vpQII')"
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-3 left-4 text-white">
                  <p className="text-xs opacity-80">{submissionData.unitNumber}</p>
                  <h4 className="text-sm font-medium">{submissionData.buildingName}</h4>
                </div>
              </div>

              {/* Submission Summary */}
              <div className="space-y-3">
                <h2 className="text-sm font-medium text-primary border-b border-gray-200 pb-2">
                  Submission Summary
                </h2>
                <div className="grid grid-cols-2 gap-y-3">
                  <div>
                    <p className="text-xs text-gray-500">Resident Name</p>
                    <p className="text-base text-primary">{submissionData.residentName}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Resident Type</p>
                    <p className="text-base text-primary">{submissionData.residentType}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Move-in Date</p>
                    <p className="text-base text-primary">{submissionData.moveInDate}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Lease Term</p>
                    <p className="text-base text-primary">{submissionData.leaseTerm}</p>
                  </div>
                </div>

                {/* Attached Documents */}
                <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                  <p className="text-xs text-gray-500 mb-2">Attached Documents</p>
                  {submissionData.documents.map((doc, index) => (
                    <div key={index} className="flex items-center gap-1 mb-1">
                      <span className="material-symbols-outlined text-blue-900 text-sm">
                        {doc.icon}
                      </span>
                      <span className="text-xs text-gray-700">{doc.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Info Box */}
              <div className="pt-2">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-blue-50 border border-blue-200">
                  <span className="material-symbols-outlined text-blue-900">info</span>
                  <p className="text-xs text-blue-900">
                    You will receive an email and a push notification as soon as the manager reviews your file.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200">
        <div className="w-full py-10 px-6 flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto gap-6">
          <div className="flex flex-col items-center md:items-start">
            <span className="text-2xl font-semibold text-primary">UrbanNexus</span>
            <p className="text-xs text-on-surface-variant mt-1">
              © 2024 UrbanNexus Society Management. All rights reserved.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <span className="text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer">Privacy Policy</span>
            <span className="text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer">Terms of Service</span>
            <span className="text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer">Help Center</span>
            <span className="text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer">Contact Support</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default PendingApprovalPage

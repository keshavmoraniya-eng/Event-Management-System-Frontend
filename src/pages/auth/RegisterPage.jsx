import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

const RegisterPage = () => {
  const navigate = useNavigate()

  // ====================================
  // ✅ ALL STATE DECLARATIONS (CRITICAL)
  // ====================================
  const [currentStep, setCurrentStep] = useState(1)
  const totalSteps = 3
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showSuccessModal, setShowSuccessModal] = useState(false)  // ← THIS FIXES THE ERROR

  // Form data
  const [formData, setFormData] = useState({
    // Step 1
    fullName: '',
    totalMembers: '',
    bloodGroup: '',
    phoneNo: '',
    // Step 2
    jobProfile: '',
    workingLocation: '',
    // Step 3
    building: '',
    apartmentNo: ''
  })

  // Static data
  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
  const buildings = [
    { value: 'A', label: 'Wing A - Azure' },
    { value: 'B', label: 'Wing B - Bronze' },
    { value: 'C', label: 'Wing C - Crystal' },
    { value: 'D', label: 'Wing D - Diamond' }
  ]

  // Handle input change
  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    setError('')
  }

  // Validate current step
  const validateStep = (step) => {
    if (step === 1) {
      if (!formData.fullName.trim()) return 'Full name is required'
      if (formData.fullName.trim().length < 2) return 'Name must be at least 2 characters'
      if (!formData.totalMembers) return 'Total members is required'
      if (parseInt(formData.totalMembers) < 1) return 'Must be at least 1 member'
      if (!formData.bloodGroup) return 'Blood group is required'
      if (!formData.phoneNo) return 'Phone number is required'
      if (!/^[0-9]{10}$/.test(formData.phoneNo)) return 'Phone must be 10 digits'
    }
    if (step === 2) {
      if (!formData.jobProfile.trim()) return 'Job profile is required'
      if (!formData.workingLocation.trim()) return 'Working location is required'
    }
    if (step === 3) {
      if (!formData.building) return 'Please select a building'
      if (!formData.apartmentNo.trim()) return 'Flat number is required'
    }
    return null
  }

  // Next step
  const handleNext = () => {
    const validationError = validateStep(currentStep)
    if (validationError) {
      setError(validationError)
      return
    }
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
      setError('')
    }
  }

  // Previous step
  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
      setError('')
    }
  }

  // Submit form
  const handleSubmit = async () => {
    const validationError = validateStep(3)
    if (validationError) {
      setError(validationError)
      return
    }

    setLoading(true)
    setError('')

    try {
      const payload = {
        fullName: formData.fullName,
        phoneNo: formData.phoneNo,
        email: '',
        role: 'RENTAL',
        apartmentNo: `${formData.building}-${formData.apartmentNo}`,
        totalMembers: parseInt(formData.totalMembers),
        jobProfile: formData.jobProfile,
        workingLocation: formData.workingLocation,
        bloodGroup: formData.bloodGroup
      }

      const response = await fetch('http://localhost:8080/api/v1/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      const data = await response.json()

      if (data.success) {
      //Navigate to pending approval page with form data
      navigate('/pending-approval', {
        state: {
          formData: formData,
          // Mock data for display (will be from API in production)
          buildingName: 'Skyline Residency',
          unitNumber: `Building ${formData.building}, Unit ${formData.apartmentNo}`,
          moveInDate: 'Oct 15, 2024',
          leaseTerm: '12 Months',
          residentName: formData.fullName,
          documents: [
            { name: 'Rent_Agreement_Signed.pdf', icon: 'description' },
            { name: 'Govt_ID_Proof.jpeg', icon: 'badge' }
          ]
        }
      })
    } else {
      setError(data.message || 'Registration failed. Please try again.')
    }
  } catch (err) {
    setError('Cannot connect to server. Please try again.')
    console.error('Registration error:', err)
  } finally {
    setLoading(false)
  }
}

  // Go to login after success
  const goToLogin = () => {
    navigate('/login', { state: { phoneNo: formData.phoneNo } })
  }

  // Step status helpers
  const isStepCompleted = (step) => step < currentStep
  const isStepActive = (step) => step === currentStep

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-surface shadow-sm sticky top-0 z-50">
        <div className="flex justify-between items-center w-full px-6 h-16 max-w-7xl mx-auto">
          <div className="text-2xl font-semibold font-bold text-primary">UrbanNexus</div>
          <div className="hidden md:flex gap-6">
            <span className="text-on-surface-variant text-sm font-medium cursor-pointer hover:bg-surface-container-high transition-colors px-1 py-1 rounded">
              Support
            </span>
          </div>
          <div className="md:hidden">
            <span className="material-symbols-outlined text-primary cursor-pointer">menu</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center py-16 px-6 relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-secondary rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary-container rounded-full blur-[100px]"></div>
        </div>

        <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
          
          {/* Left Side: Context & Progress */}
          <div className="lg:col-span-4 flex flex-col justify-center space-y-10">
            <div className="space-y-3">
              <span className="bg-secondary-container text-blue-900 px-3 py-1 rounded-full text-xs font-semibold">
                TENANT REGISTRATION
              </span>
              <h1 className="text-4xl font-bold text-primary leading-tight">
                Welcome to your new home.
              </h1>
              <p className="text-lg text-on-surface-variant">
                Join the UrbanNexus community. Complete your profile to access facilities, pay rent, and stay updated with society notices.
              </p>
            </div>

            {/* Progress Indicator */}
            <nav className="space-y-6">
              
              {[1, 2, 3].map(step => (
                <div 
                  key={step}
                  className={`flex items-center gap-6 transition-all duration-300 ${
                    isStepActive(step) ? 'scale-105' : ''
                  } ${!isStepActive(step) && !isStepCompleted(step) ? 'opacity-40' : ''}`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold shadow-lg transition-all ${
                    isStepActive(step) ? 'bg-primary text-white' :
                    isStepCompleted(step) ? 'bg-green-600 text-white' :
                    'border-2 border-outline bg-white text-on-surface'
                  }`}>
                    {isStepCompleted(step) && !isStepActive(step) ? (
                      <span className="material-symbols-outlined text-white">check</span>
                    ) : (
                      step
                    )}
                  </div>
                  <div>
                    <p className={`text-sm font-medium ${
                      isStepActive(step) || isStepCompleted(step) 
                        ? 'text-primary font-bold' 
                        : 'text-on-surface-variant'
                    }`}>
                      {step === 1 && 'Personal Identity'}
                      {step === 2 && 'Professional Life'}
                      {step === 3 && 'Unit Details'}
                    </p>
                    <p className="text-xs text-on-surface-variant">
                      {step === 1 && 'Name & Contact Details'}
                      {step === 2 && 'Employment Information'}
                      {step === 3 && 'Apartment Allocation'}
                    </p>
                  </div>
                </div>
              ))}

            </nav>
          </div>

          {/* Right Side: Form Canvas */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-xl shadow-sm p-6 md:p-10 relative min-h-[500px] flex flex-col border border-gray-200">
              <form className="flex-grow" onSubmit={(e) => e.preventDefault()}>
                
                {/* Step 1: Personal Identity */}
                {currentStep === 1 && (
                  <div className="step-transition space-y-6">
                    <h2 className="text-2xl font-semibold text-primary pb-3 border-b border-gray-200">
                      Personal Identity
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-1">
                        <label className="block text-sm font-medium text-gray-800">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.fullName}
                          onChange={(e) => handleChange('fullName', e.target.value)}
                          placeholder="Johnathan Doe"
                          className="w-full px-6 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition-all bg-gray-50 outline-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="block text-sm font-medium text-gray-800">
                          Total Family Members <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="number"
                          min="1"
                          max="20"
                          value={formData.totalMembers}
                          onChange={(e) => handleChange('totalMembers', e.target.value)}
                          placeholder="2"
                          className="w-full px-6 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition-all bg-gray-50 outline-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="block text-sm font-medium text-gray-800">
                          Blood Group <span className="text-red-500">*</span>
                        </label>
                        <select
                          value={formData.bloodGroup}
                          onChange={(e) => handleChange('bloodGroup', e.target.value)}
                          className="w-full px-6 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition-all bg-gray-50 appearance-none outline-none"
                        >
                          <option value="" disabled>Select blood group</option>
                          {bloodGroups.map(bg => (
                            <option key={bg} value={bg}>{bg}</option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="block text-sm font-medium text-gray-800">
                          Phone Number <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          maxLength="10"
                          value={formData.phoneNo}
                          onChange={(e) => handleChange('phoneNo', e.target.value.replace(/\D/g, ''))}
                          placeholder="98765 43210"
                          className="w-full px-6 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition-all bg-gray-50 outline-none"
                        />
                      </div>
                    </div>

                    {/* Image Decoration */}
                    <div className="pt-6">
                      <div 
                        className="w-full h-48 rounded-xl bg-cover bg-center opacity-80"
                        style={{
                          backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAt--Li44yrembSewXs7UdQONe7XUsmkX1hPUcwPWFhiBXcSHUUSTaeBRgwzX_e-sGpC_bXZgj9Yrwy-WKcsDfydDktln5jG8XiicXLhn7k0tJk7tuqF3EOM5l7a0TV0yKntOPLa3h32uL4yGFjzUbbAvsShK2aBAuTELRpxBWd8I3zJoJqPJBj5GHWGllVKngPb6kIXP4jIb_bres_ZLKPNMlxu_WA1XyL-QPGWOjvM_jBq-nCO-cq8XuMYSYztRAssPnkBv-S9t4')"
                        }}
                      ></div>
                    </div>
                  </div>
                )}

                {/* Step 2: Professional Life */}
                {currentStep === 2 && (
                  <div className="step-transition space-y-6">
                    <h2 className="text-2xl font-semibold text-primary pb-3 border-b border-gray-200">
                      Professional Life
                    </h2>
                    <div className="space-y-6">
                      <div className="space-y-1">
                        <label className="block text-sm font-medium text-gray-800">
                          Job Profile (Designation / Industry) <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.jobProfile}
                          onChange={(e) => handleChange('jobProfile', e.target.value)}
                          placeholder="Senior Architect - FinTech"
                          className="w-full px-6 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition-all bg-gray-50 outline-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="block text-sm font-medium text-gray-800">
                          Working Location (Office Address/City) <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.workingLocation}
                          onChange={(e) => handleChange('workingLocation', e.target.value)}
                          placeholder="Skyline Business Park, Sector 44"
                          className="w-full px-6 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition-all bg-gray-50 outline-none"
                        />
                      </div>
                    </div>

                    <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
                      <p className="text-base text-blue-900">
                        This information helps us understand our community demographic and organize networking events for our residents.
                      </p>
                    </div>
                  </div>
                )}

                {/* Step 3: Unit Details */}
                {currentStep === 3 && (
                  <div className="step-transition space-y-6">
                    <h2 className="text-2xl font-semibold text-primary pb-3 border-b border-gray-200">
                      Apartment Allocation
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-1">
                        <label className="block text-sm font-medium text-gray-800">
                          Building Name / Wing <span className="text-red-500">*</span>
                        </label>
                        <select
                          value={formData.building}
                          onChange={(e) => handleChange('building', e.target.value)}
                          className="w-full px-6 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition-all bg-gray-50 appearance-none outline-none"
                        >
                          <option value="" disabled>Select Building</option>
                          {buildings.map(b => (
                            <option key={b.value} value={b.value}>{b.label}</option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="block text-sm font-medium text-gray-800">
                          Flat Number <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.apartmentNo}
                          onChange={(e) => handleChange('apartmentNo', e.target.value)}
                          placeholder="e.g. 1204"
                          className="w-full px-6 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition-all bg-gray-50 outline-none"
                        />
                      </div>
                    </div>

                    <div className="mt-6 p-6 bg-gray-100 rounded-lg flex items-start gap-3">
                      <span className="material-symbols-outlined text-blue-900">verified_user</span>
                      <div>
                        <p className="text-sm font-bold text-blue-900">Verification Note</p>
                        <p className="text-xs text-gray-600 mt-1">
                          The management will verify your rental agreement and unit details within 24 hours of submission.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Error Message */}
                {error && (
                  <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                    {error}
                  </div>
                )}
              </form>

              {/* Form Controls */}
              <div className="mt-16 flex justify-between items-center">
                <button
                  type="button"
                  onClick={handleBack}
                  className={`font-medium text-sm text-on-surface-variant flex items-center gap-1 hover:text-primary transition-colors ${
                    currentStep === 1 ? 'invisible' : ''
                  }`}
                >
                  <span className="material-symbols-outlined">arrow_back</span>
                  Back
                </button>

                <div className="flex-grow"></div>

                {currentStep < totalSteps ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="bg-blue-900 text-white px-16 py-3 rounded-lg text-sm font-medium flex items-center gap-2 shadow-md hover:opacity-90 active:scale-95 transition-all"
                  >
                    Next
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={loading}
                    className="bg-blue-900 text-white px-16 py-3 rounded-lg text-sm font-medium shadow-md hover:opacity-90 active:scale-95 transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                        Submitting...
                      </>
                    ) : (
                      'Submit Registration'
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* ✅ Success Modal - USES showSuccessModal STATE */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-blue-900/20 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-10 text-center space-y-6">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="material-symbols-outlined text-green-600 text-5xl" style={{ fontVariationSettings: "'wght' 700" }}>
                check_circle
              </span>
            </div>
            <h3 className="text-2xl font-semibold text-blue-900">Registration Complete</h3>
            <p className="text-base text-gray-600">
              Welcome to UrbanNexus! Your details have been sent to the society office for verification.
              You will receive an email once approved.
            </p>
            <button
              onClick={goToLogin}
              className="w-full bg-blue-900 text-white py-3 rounded-lg text-sm font-medium shadow-md hover:opacity-90"
            >
              Go to Login
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200">
        <div className="w-full py-10 px-6 flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto gap-6">
          <div className="text-2xl font-semibold text-blue-900">UrbanNexus</div>
          <p className="text-xs text-blue-900">© 2024 UrbanNexus Society Management. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <span className="text-gray-600 text-xs cursor-pointer hover:text-blue-900 transition-colors">Privacy Policy</span>
            <span className="text-gray-600 text-xs cursor-pointer hover:text-blue-900 transition-colors">Terms of Service</span>
            <span className="text-gray-600 text-xs cursor-pointer hover:text-blue-900 transition-colors">Help Center</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default RegisterPage

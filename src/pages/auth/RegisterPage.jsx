const RegisterPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-purple-100 p-6">
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full text-center">
        <h1 className="text-3xl font-bold text-purple-900 mb-4">Register Page</h1>
        <p className="text-gray-600 mb-6">Multi-step registration coming soon</p>
        <a 
          href="/login" 
          className="inline-block bg-purple-900 text-white px-6 py-3 rounded-lg hover:opacity-90"
        >
          Back to Login
        </a>
      </div>
    </div>
  )
}

export default RegisterPage

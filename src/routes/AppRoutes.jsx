import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Loader from '../components/common/Loader'

// Lazy load pages
const LoginPage = lazy(() => import('../pages/auth/LoginPage'))
const RegisterPage = lazy(() => import('../pages/auth/RegisterPage'))
const VerifyOtpPage = lazy(() => import('../pages/auth/VerifyOtpPage'))
const PendingApprovalPage = lazy(() => import('../pages/auth/PendingApprovalPage'))
const RentalDashboard = lazy(() => import('../pages/rental/RentalDashboard'))
const ManagerDashboard = lazy(() => import('../pages/manager/ManagerDashboard'))
const OwnerDashboard = lazy(() => import('../pages/owner/OwnerDashboard'))
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'))

const AppRoutes = () => {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/verify-otp" element={<VerifyOtpPage />} />
        <Route path="/pending-approval" element={<PendingApprovalPage/>} />
        <Route path="/rental/*" element={<RentalDashboard />} />
        <Route path="/manager/*" element={<ManagerDashboard />} />
        <Route path="/owner/*" element={<OwnerDashboard />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  )
}

export default AppRoutes

import { useAuth } from '../../context/AuthContext';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';

const ManagerDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-surface-container-low">
      <Header />
      <main className="flex-grow container mx-auto px-6 py-8">
        <div className="bg-white rounded-xl shadow p-8">
          <h1 className="text-3xl font-bold text-primary mb-2">Welcome, {user?.fullName}!</h1>
          <p className="text-on-surface-variant mb-4">Role: {user?.role}</p>
          <p className="text-on-surface-variant">Manager Dashboard - Coming Soon</p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ManagerDashboard;

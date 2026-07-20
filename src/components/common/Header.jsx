import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Header = ({ showSupport = true }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-surface shadow-sm sticky top-0 z-50">
      <div className="flex justify-between items-center w-full px-md h-xl max-w-container-max mx-auto">
        <Link to="/" className="font-headline-md text-headline-md font-bold text-primary flex items-center gap-2">
          <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
            domain
          </span>
          UrbanNexus
        </Link>

        <div className="flex items-center gap-sm">
          {showSupport && (
            <button className="font-label-md text-label-md text-on-surface-variant hover:bg-surface-container-high transition-colors px-md py-xs rounded-full cursor-pointer active:opacity-80">
              Support
            </button>
          )}

          {user && (
            <button
              onClick={handleLogout}
              className="font-label-md text-label-md text-on-surface-variant hover:bg-surface-container-high transition-colors px-md py-xs rounded-full cursor-pointer"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;


import { Link, useLocation, useNavigate } from 'react-router-dom';
import { getUser, logout } from '../utils/api';

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = getUser();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <Link to="/" className="logo">Blind Hire</Link>
      <div className="nav-links">
        {user ? (
          <>
            {user.role === 'applicant' && <Link to="/profile">Profile</Link>}
            <span className="nav-user">Hi, {user.name}</span>
            <button className="link-button" onClick={handleLogout}>Log out</button>
          </>
        ) : (
          <>
            <Link to="/login">Log in</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      <div className="navbar-inner">
        <Link to="/" className="logo">
          <span className="logo-mark">B</span>
          <span className="logo-text">
            Blind<span>Hire</span>
          </span>
        </Link>

        <div className="nav-links">
          {user ? (
            <>
              {user.role === 'company' && (
                <>
                  <Link
                    to="/post-job"
                    className={isActive('/post-job') ? 'nav-link active' : 'nav-link'}
                  >
                    Post a job
                  </Link>
                  <Link
                    to="/my-jobs"
                    className={isActive('/my-jobs') ? 'nav-link active' : 'nav-link'}
                  >
                    My jobs
                  </Link>
                </>
              )}

              {user.role === 'applicant' && (
                <>
                  <Link
                    to="/jobs"
                    className={isActive('/jobs') ? 'nav-link active' : 'nav-link'}
                  >
                    Explore jobs
                  </Link>
                  <Link
                    to="/my-applications"
                    className={isActive('/my-applications') ? 'nav-link active' : 'nav-link'}
                  >
                    My applications
                  </Link>
                </>
              )}

              <div className="nav-account">
                <div className="nav-avatar">
                  {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                </div>
                <div className="nav-account-info">
                  <span className="nav-user">{user.name}</span>
                  <span className="nav-role">
                    {user.role === 'company' ? 'Company account' : 'Applicant account'}
                  </span>
                </div>
              </div>

              <button className="nav-logout" onClick={handleLogout}>
                Log out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className={isActive('/login') ? 'nav-link active' : 'nav-link'}
              >
                Log in
              </Link>
              <Link to="/register" className="nav-register">
                Get started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

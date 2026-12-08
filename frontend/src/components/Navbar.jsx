import { Link, useNavigate } from 'react-router-dom';
import { getUser, logout } from '../utils/api';

function Navbar() {
  const navigate = useNavigate();
  const user = getUser();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">Blind Hire</Link>
      <div className="nav-links">
        {user ? (
          <>
            {user.role === 'company' && <Link to="/post-job">Post a job</Link>}
            {user.role === 'company' && <Link to="/my-jobs">My jobs</Link>}
            {user.role === 'applicant' && <Link to="/my-applications">My applications</Link>}
            {user.role === 'applicant' && <Link to="/jobs">Jobs</Link>}
            <span className="nav-user">Hi, {user.name}</span>
            <button className="link-button" onClick={handleLogout}>Log out</button>
          </>
        ) : (
          <>
            <Link to="/login">Log in</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;

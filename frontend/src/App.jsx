
import { Routes, Route, useLocation } from 'react-router-dom';

import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import Profile from './pages/Profile';
import PostJob from './pages/PostJob';
import ReviewApplications from './pages/ReviewApplications';
import Apply from './pages/Apply';
import MyJobs from './pages/MyJobs';
import EditJob from './pages/EditJob';
import MyApplications from './pages/MyApplications';
import Jobs from './pages/Jobs';

function App() {
  const location = useLocation();

  const isPublicPage = ['/', '/login', '/register'].includes(
    location.pathname
  );

  return (
    <>
      <Navbar />

      <main className={`container ${isPublicPage ? 'public-main' : 'app-main'}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

          <Route path="/post-job" element={<ProtectedRoute><PostJob /></ProtectedRoute>} />
          <Route path="/my-jobs" element={<ProtectedRoute><MyJobs /></ProtectedRoute>} />
          <Route path="/jobs/:jobId/edit" element={<ProtectedRoute><EditJob /></ProtectedRoute>} />
          <Route path="/my-applications" element={<ProtectedRoute><MyApplications /></ProtectedRoute>} />

          <Route path="/jobs" element={<ProtectedRoute><Jobs /></ProtectedRoute>} />
          <Route path="/jobs/:jobId/apply" element={<ProtectedRoute><Apply /></ProtectedRoute>} />

          <Route path="/review-applications/:jobId" element={<ProtectedRoute><ReviewApplications /></ProtectedRoute>} />
        </Routes>
      </main>
    </>
  );
}

export default App;

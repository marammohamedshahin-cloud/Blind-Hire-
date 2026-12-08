
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import PostJob from './pages/PostJob';
import ReviewApplications from './pages/ReviewApplications';
import Apply from './pages/Apply';
import MyJobs from './pages/MyJobs';
import EditJob from './pages/EditJob';
import MyApplications from './pages/MyApplications';

function App() {
  return (
    <>
      <Navbar />

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/post-job" element={<ProtectedRoute><PostJob /></ProtectedRoute>} />
          <Route path="/my-jobs" element={<ProtectedRoute><MyJobs /></ProtectedRoute>} />
          <Route path="/jobs/:jobId/edit" element={<ProtectedRoute><EditJob /></ProtectedRoute>} />
          <Route path="/my-applications" element={<ProtectedRoute><MyApplications /></ProtectedRoute>} />

          <Route
            path="/jobs/:jobId/apply"
            element={<Apply />}
          />

          <Route path="/review-applications/:jobId" element={<ProtectedRoute><ReviewApplications /></ProtectedRoute>} />
        </Routes>
      </main>
    </>
  );
}

export default App;

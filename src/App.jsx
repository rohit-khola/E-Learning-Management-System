import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import Login from './pages/Login';
import { Dashboard, Courses, CourseDetail, Lesson, People } from './pages/Portal';
function Home() {
  const {user} = useAuth();
  return <Navigate to={user ? `/${user.role}/dashboard` : '/login'} replace />;
}
function Protected({role, children}) {
  const {user} = useAuth();
  return user?.role === role ? children : <Home />;
}
export default function App() {
  return <AuthProvider><DataProvider><BrowserRouter><Routes>
    <Route path="/login" element={<Login />} />
    {['student','teacher','admin'].map(role => <Route key={role} path={`/${role}`}>
      <Route path="dashboard" element={<Protected role={role}><Dashboard /></Protected>} />
      <Route path="content" element={<Protected role={role}><Courses /></Protected>} />
      <Route path="content/:courseId" element={<Protected role={role}><CourseDetail /></Protected>} />
      <Route path="content/:courseId/:chapterId" element={<Protected role={role}><Lesson /></Protected>} />
      {role !== 'student' && <Route path={role === 'admin' ? 'users' : 'students'} element={<Protected role={role}><People /></Protected>} />}
    </Route>)}
    <Route path="*" element={<Home />} />
  </Routes></BrowserRouter></DataProvider></AuthProvider>;
}

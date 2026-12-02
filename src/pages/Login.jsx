import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BookOpen, GraduationCap, Users, Shield, Eye, EyeOff } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [selectedRole, setSelectedRole] = useState(null);
  const { login, getDemoCredentials, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  if (isAuthenticated && user) return <Navigate to={`/${user.role}/dashboard`} replace />;

  const demoCredentials = getDemoCredentials();

  const roles = [
    {
      id: 'student',
      name: 'Student',
      icon: GraduationCap,
      description: 'Access courses and read learning materials',
      color: 'bg-primary-500',
      credentials: demoCredentials.student,
    },
    {
      id: 'teacher',
      name: 'Teacher',
      icon: Users,
      description: 'View assigned courses and enrolled students',
      color: 'bg-emerald-500',
      credentials: demoCredentials.teacher,
    },
    {
      id: 'admin',
      name: 'Admin',
      icon: Shield,
      description: 'Manage courses and view users',
      color: 'bg-amber-500',
      credentials: demoCredentials.admin,
    },
  ];

  const handleRoleSelect = (role) => {
    setSelectedRole(role.id);
    setEmail(role.credentials.email);
    setPassword(role.credentials.password);
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please enter both email and password');
      return;
    }

    const result = login(email, password, selectedRole);
    if (result.success) {
      const dashboardPaths = {
        student: '/student/dashboard',
        teacher: '/teacher/dashboard',
        admin: '/admin/dashboard',
      };
      navigate(dashboardPaths[result.user.role]);
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-primary-500 rounded-xl">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-text-primary">EduLearn LMS</h1>
          </div>
          <p className="text-text-secondary text-lg">Your complete learning management solution</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Left Side - Role Selection */}
            <div className="p-8 bg-slate-50">
              <h2 className="text-xl font-semibold text-text-primary mb-2">Select Your Role</h2>
              <p className="text-text-secondary mb-6">Choose a role to auto-fill demo credentials</p>
              
              <div className="space-y-4">
                {roles.map((role) => {
                  const Icon = role.icon;
                  const isSelected = selectedRole === role.id;
                  return (
                    <button
                      key={role.id}
                      onClick={() => handleRoleSelect(role)}
                      className={`w-full p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                        isSelected
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-slate-200 bg-white hover:border-primary-300 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-lg ${role.color}`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-text-primary">{role.name}</h3>
                          <p className="text-sm text-text-secondary mt-1">{role.description}</p>
                          {(
                            <div className="mt-3 p-3 bg-white rounded-lg border border-slate-200">
                              <p className="text-xs text-text-muted mb-1">Demo Credentials:</p>
                              <p className="text-sm font-mono text-text-primary">{role.credentials.email}</p>
                              <p className="text-sm font-mono text-text-secondary">{role.credentials.password}</p>
                            </div>
                          )}
                        </div>
                        {isSelected && (
                          <div className="w-5 h-5 bg-primary-500 rounded-full flex items-center justify-center">
                            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Side - Login Form */}
            <div className="p-8">
              <h2 className="text-xl font-semibold text-text-primary mb-2">Sign In</h2>
              <p className="text-text-secondary mb-6">Enter your credentials to access the platform</p>

              <form onSubmit={handleSubmit} className="space-y-5">
                {error && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-red-600 text-sm">{error}</p>
                  </div>
                )}

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-text-primary mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      id="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors pr-12"
                      placeholder="Enter your password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-4 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 focus:ring-4 focus:ring-primary-200 transition-all duration-200"
                >
                  Sign In
                </button>
              </form>

              <div className="mt-6 pt-6 border-t border-slate-200">
                <p className="text-sm text-text-muted text-center">
                  This is a demo application. Select a role above to auto-fill credentials.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-text-muted text-sm mt-6">
          EduLearn LMS - Learning Management System Demo
        </p>
      </div>
    </div>
  );
};

export default Login;

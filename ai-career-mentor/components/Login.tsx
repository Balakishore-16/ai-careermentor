import React, { useState } from 'react';
import { Eye, EyeOff } from './common/Icons';

interface LoginProps {
  onLoginSuccess: () => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    onLoginSuccess();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-slate-100 dark:bg-slate-900">
      <div className="absolute top-0 left-0 w-72 h-72 bg-secondary-500 rounded-full mix-blend-multiply filter blur-xl opacity-30 dark:opacity-50 dark:mix-blend-screen animate-blob"></div>
      <div className="absolute top-0 right-0 w-72 h-72 bg-primary-500 rounded-full mix-blend-multiply filter blur-xl opacity-30 dark:opacity-50 dark:mix-blend-screen animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-secondary-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 dark:opacity-50 dark:mix-blend-screen animate-blob animation-delay-4000"></div>
      
      <style>{`
        .input-field-login { margin-top: 0.25rem; display: block; width: 100%; padding: 0.75rem 1rem; background-color: rgba(241, 245, 249, 0.8); border: 1px solid #cbd5e1; color: #0f172a; border-radius: 0.5rem; outline: none; transition: all 0.2s; } 
        .dark .input-field-login { background-color: rgba(30, 41, 59, 0.8); border-color: #475569; color: white; }
        .input-field-login::placeholder { color: #94a3b8; }
        .dark .input-field-login::placeholder { color: #64748b; }
        .input-field-login:focus { box-shadow: 0 0 0 2px rgba(56, 189, 248, 0.5); border-color: #38bdf8; }
        .animate-blob { animation: blob 7s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
      `}</style>

      <div className="w-full max-w-md bg-white/60 dark:bg-slate-800/60 backdrop-blur-lg rounded-2xl shadow-2xl p-8 animate-fade-in border border-slate-200 dark:border-slate-700">
        <h1 className="text-3xl font-bold text-center text-slate-800 dark:text-white mb-2">AI Career Mentor</h1>
        <p className="text-center text-slate-600 dark:text-slate-300 mb-8">Sign in to accelerate your career journey.</p>
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-200">Email Address</label>
            <input
              type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)}
              required className="input-field-login" placeholder="you@example.com"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-slate-700 dark:text-slate-200">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'} id="password" value={password} onChange={(e) => setPassword(e.target.value)}
                required className="input-field-login pr-10" placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>
          <button
            type="submit"
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-lg text-sm font-medium text-white bg-gradient-to-r from-primary-600 to-secondary-500 hover:from-primary-700 hover:to-secondary-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-100 dark:focus:ring-offset-slate-800 focus:ring-primary-500 transition-all transform hover:scale-105"
          >
            Login
          </button>
          <p className="text-center text-xs text-slate-500 dark:text-slate-400">
            This is a demo. Any email/password will work.
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Book, RefreshCw, CheckCircle, UserPlus, LogIn, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { setCurrentUser, loadUsers, saveUser, initializeDB } from '../utils';

const Login = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('student');
  const [captcha, setCaptcha] = useState('');
  const [userCaptcha, setUserCaptcha] = useState('');
  const [error, setError] = useState('');

  const generateCaptcha = () => {
    const chars = 'ABCDEF123456'; 
    let res = '';
    for (let i = 0; i < 6; i++) {
        res += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptcha(res);
  };

  useEffect(() => {
    initializeDB();
    generateCaptcha();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (userCaptcha.toUpperCase() !== captcha) {
      setError('Wrong code. Please try again.');
      generateCaptcha();
      setUserCaptcha('');
      return;
    }

    if (isLogin) {
      const users = loadUsers();
      const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
      if (!user) {
        setError('Wrong email or password.');
        generateCaptcha();
        return;
      }
      setCurrentUser(user);
      navigate('/');
    } else {
      if (!name || !email || !password) return setError('Please fill all parts.');
      const users = loadUsers();
      if (users.find(u => u.email === email)) return setError('Email already used.');
      
      const newUser = { 
        name, 
        email, 
        password, 
        role, 
        avatar: role === 'teacher' ? 'Teacher' : 'Student' 
      };
      const saved = saveUser(newUser);
      setCurrentUser(saved);
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 relative flat-shadow">
      <motion.div 
        layout
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md p-8 bg-white border border-slate-200 rounded-xl relative z-10 flat-shadow"
      >
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-indigo-600 rounded-lg flex items-center justify-center text-white mx-auto mb-5 flat-icon">
            <Book className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">KLU <span className="text-indigo-600">Assignments</span></h1>
          <p className="text-sm font-semibold text-slate-400 mt-1">Academics Management</p>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -5 }} 
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 text-sm font-bold rounded-lg flex items-center gap-2"
          >
            <CheckCircle className="w-4 h-4" />
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-3">
            {!isLogin && (
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name" 
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:border-indigo-600 transition-all outline-none font-bold text-sm"
                  required
                />
              </div>
            )}

            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="University Email" 
                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:border-indigo-600 transition-all outline-none font-bold text-sm"
                required
              />
            </div>

            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password" 
                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:border-indigo-600 transition-all outline-none font-bold text-sm"
                required
              />
            </div>

            {!isLogin && (
              <div className="flex gap-2 p-1 bg-slate-100 rounded-lg">
                <button 
                  type="button"
                  onClick={() => setRole('student')}
                  className={`flex-1 py-2.5 rounded text-xs font-bold uppercase transition-all ${role === 'student' ? 'bg-white text-indigo-600' : 'text-slate-400'}`}
                >
                  Student
                </button>
                <button 
                  type="button"
                  onClick={() => setRole('teacher')}
                  className={`flex-1 py-2.5 rounded text-xs font-bold uppercase transition-all ${role === 'teacher' ? 'bg-white text-indigo-600' : 'text-slate-400'}`}
                >
                  Faculty
                </button>
              </div>
            )}

            <div className="space-y-2 p-4 bg-slate-50 rounded-lg border border-slate-200">
              <div className="flex items-center justify-between px-1 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                Security Code
                <button 
                  type="button"
                  onClick={generateCaptcha}
                  className="p-1 text-indigo-600 hover:bg-slate-200 rounded"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex-1 h-12 bg-white rounded border border-slate-200 flex items-center justify-center select-none text-xl font-bold text-slate-300 italic tracking-[0.4rem]">
                  {captcha}
                </div>
                <input 
                  type="text" 
                  value={userCaptcha}
                  onChange={(e) => setUserCaptcha(e.target.value)}
                  placeholder="Code"
                  className="w-20 h-12 bg-white border border-slate-200 rounded px-2 text-center font-bold text-slate-700 focus:border-indigo-600 outline-none text-sm"
                  required
                />
              </div>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold text-sm transition-all active:scale-[0.98] mt-2"
          >
            {isLogin ? 'Log In' : 'Register Now'}
          </button>
        </form>

        {isLogin && (
          <div className="mt-8 pt-6 border-t border-slate-100">
            <p className="text-center text-xs text-slate-400 font-bold mb-4">University Access</p>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => {
                  setEmail('staff@klu.ac.in');
                  setPassword('pass123');
                }}
                className="flex items-center justify-center gap-2 py-2.5 px-2 bg-slate-50 border border-slate-200 rounded-lg text-[10px] font-bold text-slate-500 hover:border-indigo-600 hover:text-indigo-600 transition-all uppercase tracking-tight"
              >
                Faculty Demo
              </button>
              <button 
                onClick={() => {
                  setEmail('student@klu.ac.in');
                  setPassword('pass123');
                }}
                className="flex items-center justify-center gap-2 py-2.5 px-2 bg-slate-50 border border-slate-200 rounded-lg text-[10px] font-bold text-slate-500 hover:border-indigo-600 hover:text-indigo-600 transition-all uppercase tracking-tight"
              >
                Student Demo
              </button>
            </div>
          </div>
        )}

        <div className="mt-6 pt-6 border-t border-slate-100 text-center">
            <button 
                onClick={() => {setIsLogin(!isLogin); setError('')}}
                className="text-sm font-bold text-slate-400 hover:text-indigo-600 transition-colors flex items-center justify-center gap-2 mx-auto"
            >
                {isLogin ? (
                    <> <UserPlus className="w-4 h-4" /> New user? <span className="text-indigo-600">Join Here</span> </>
                ) : (
                    <> <LogIn className="w-4 h-4" /> Have a user? <span className="text-indigo-600">Log In</span> </>
                )}
            </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;

import React from 'react';
import { Bell, Search, User, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser, logoutUser } from '../../utils';

const Header = () => {
  const navigate = useNavigate();
  const user = getCurrentUser();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-10 px-8 flex items-center justify-between shadow-sm">
      {/* Welcome Message */}
      <div className="flex-1">
        <h1 className="text-xl font-black text-slate-800 tracking-tight leading-none uppercase text-xs text-slate-400 mb-1">
          {user?.role === 'teacher' ? 'Instructor Portal' : 'Student Portal'}
        </h1>
        <p className="text-lg font-bold text-slate-700 leading-tight">
          Welcome back, {user?.name}! 👋
        </p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-6">
        {/* Search */}
        <div className="relative group hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Search resources..." 
            className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 w-64 transition-all outline-none font-medium text-slate-600"
          />
        </div>

        {/* Notifications */}
        <button className="relative p-2.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all border border-transparent hover:border-indigo-100/50">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3 pl-6 border-l border-slate-200 group relative cursor-pointer">
          <div className="text-right hidden md:block">
            <p className="text-sm font-black text-slate-800 leading-none">{user?.name}</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{user?.email}</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-100 to-purple-100 flex items-center justify-center border-2 border-white shadow-md overflow-hidden transition-transform group-hover:scale-105 active:scale-95">
            <span className="text-2xl">{user?.avatar || '👤'}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

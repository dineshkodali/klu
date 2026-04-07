import React, { useState } from 'react';
import { 
  Book, 
  Search, 
  User, 
  Clock, 
  ArrowRight,
  Filter,
} from 'lucide-react';
import { motion } from 'framer-motion';

const Courses = () => {
  const [search, setSearch] = useState('');

  const courses = [
    { id: 1, title: 'Advanced Calculus', teacher: 'Dr. Sarah Smith', students: 42, duration: '12 Weeks', level: 'Hard' },
    { id: 2, title: 'Quantum Physics', teacher: 'Prof. James Wilson', students: 28, duration: '10 Weeks', level: 'Hard' },
    { id: 3, title: 'Organic Chemistry', teacher: 'Dr. Emily Brown', students: 35, duration: '12 Weeks', level: 'Medium' },
    { id: 4, title: 'World History', teacher: 'Prof. Michael Davis', students: 50, duration: '8 Weeks', level: 'Easy' },
  ];

  const filtered = courses.filter(c => 
    c.title.toLowerCase().includes(search.toLowerCase()) ||
    c.teacher.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto py-2">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Classes</h2>
          <p className="text-slate-400 font-bold text-sm">Find and join new school classes.</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full text-sm font-bold">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
          <input 
            type="text" 
            placeholder="Search classes..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg outline-none focus:border-indigo-600 shadow-none transition-all" 
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-400 hover:text-indigo-600 rounded-lg font-bold text-xs uppercase tracking-widest transition-all flat-shadow">
          <Filter className="w-4 h-4" /> Filter
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((c) => (
          <motion.div 
            key={c.id}
            whileHover={{ y: -2 }}
            className="bg-white border border-slate-200 rounded-xl p-6 hover:border-indigo-600 transition-all flat-shadow group"
          >
            <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center mb-6 flat-icon">
              <Book className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2 leading-tight">{c.title}</h3>
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                <User className="w-4 h-4" /> {c.teacher}
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                <Clock className="w-4 h-4" /> {c.duration}
              </div>
              <div className="px-2 py-0.5 bg-slate-50 border border-slate-100 text-[10px] font-bold uppercase tracking-widest text-slate-400 w-fit rounded">
                {c.level}
              </div>
            </div>
            <button className="w-full py-3 bg-indigo-600 text-white rounded-lg font-bold text-xs uppercase tracking-widest transition-all hover:bg-indigo-700 flex items-center justify-center gap-2">
              Join Class <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Courses;

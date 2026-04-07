import React from 'react';
import { 
  Users, 
  CheckSquare, 
  Clock, 
  Book, 
  ChevronRight, 
  ArrowRight,
  TrendingUp,
  CheckCircle,
  Calendar
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getCurrentUser, loadData, loadSubmissions } from '../utils';

const Dashboard = () => {
  const user = getCurrentUser();
  const isTeacher = user?.role === 'teacher';
  
  const assignments = loadData();
  const submissions = loadSubmissions();

  const stats = [
    { 
      label: isTeacher ? 'Need Grading' : 'Work to Do', 
      value: isTeacher ? submissions.filter(s => s.status === 'submitted').length : assignments.filter(a => !a.completed).length, 
      icon: isTeacher ? CheckSquare : Clock, 
      color: 'text-indigo-600', 
      bg: 'bg-slate-50' 
    },
    { 
      label: isTeacher ? 'Total Students' : 'Done Work', 
      value: isTeacher ? '124' : assignments.filter(a => a.completed).length, 
      icon: Users, 
      color: 'text-emerald-600', 
      bg: 'bg-slate-50' 
    },
    { 
      label: isTeacher ? 'Avg. Score' : 'My Score', 
      value: isTeacher ? '88%' : '3.8', 
      icon: TrendingUp, 
      color: 'text-blue-600', 
      bg: 'bg-slate-50' 
    },
    { 
      label: 'My Classes', 
      value: '4', 
      icon: Book, 
      color: 'text-purple-600', 
      bg: 'bg-slate-50' 
    },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto py-2">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
            Welcome, {user?.name}
          </h2>
          <p className="text-slate-500 font-bold text-sm">Overview of your activity and school tasks.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-600 flat-shadow">
          <Calendar className="w-4 h-4" />
          {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 bg-white border border-slate-200 rounded-xl flex items-center gap-5 flat-shadow"
          >
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.bg} ${stat.color} flat-icon`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-slate-800 rounded-xl p-8 text-white relative flat-shadow">
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-2">
                {isTeacher ? 'Pending Submissions' : 'Upcoming Homework'}
              </h3>
              <p className="text-slate-400 text-sm mb-6 max-w-md font-bold">
                {isTeacher 
                  ? 'There are new student submissions waiting to be graded.' 
                  : 'Check your upcoming deadlines and submit your work on time.'}
              </p>
              <Link 
                to={isTeacher ? "/grading" : "/assignments"}
                className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold text-xs uppercase tracking-widest transition-all"
              >
                {isTeacher ? 'View Reports' : 'Visit Work Portal'}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Book className="w-32 h-32" />
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-bold text-slate-800 uppercase tracking-widest px-1">Recent Updates</h4>
            <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100 overflow-hidden flat-shadow">
              {[
                { title: 'Work Submitted', desc: 'A student sent in "Calculus Homework"', time: '20 mins ago', icon: CheckCircle, color: 'text-emerald-500' },
                { title: 'Class Update', desc: 'New materials added in Physics', time: '2 hours ago', icon: Book, color: 'text-indigo-500' },
                { title: 'Marking Complete', desc: 'History Work evaluation is ready', time: 'Yesterday', icon: TrendingUp, color: 'text-blue-500' }
              ].map((item, i) => (
                <div key={i} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center ${item.color} flat-icon`}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">{item.title}</p>
                      <p className="text-xs text-slate-400 font-bold">{item.desc}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-slate-300 uppercase">{item.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar help */}
        <div className="space-y-6">
          <div className="p-6 bg-white border border-slate-200 rounded-xl flat-shadow">
            <h4 className="text-sm font-bold text-slate-800 uppercase tracking-widest mb-6">Quick Links</h4>
            <div className="space-y-2">
              {['Advanced Calculus', 'Quantum Physics', 'Organic Chemistry'].map((course, i) => (
                <button key={i} className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 group text-left transition-all">
                  <span className="text-sm font-bold text-slate-600">{course}</span>
                  <ChevronRight className="w-4 h-4 text-slate-200" />
                </button>
              ))}
            </div>
          </div>

          <div className="p-6 bg-indigo-600 rounded-xl text-white flat-shadow">
            <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-200 mb-1">Coming Up</p>
            <h4 className="text-lg font-bold mb-4">School Meeting</h4>
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-100 mb-6">
              <Clock className="w-4 h-4" /> Today, 4:00 PM
            </div>
            <button className="w-full py-3 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-bold uppercase tracking-widest transition-all">
              Add to Calendar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

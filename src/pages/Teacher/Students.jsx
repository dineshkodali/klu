import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Mail, 
  Search,
  MoreVertical,
  UserCheck,
} from 'lucide-react';
import { loadUsers } from '../../utils';

const Students = () => {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    // Reload users on mount to ensure list is fresh
    const allUsers = loadUsers();
    setStudents(allUsers.filter(u => u.role === 'student'));
  }, []);

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto py-2">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Student List</h2>
          <p className="text-slate-400 font-bold text-sm">See all students who joined the school.</p>
        </div>
        <div className="flex items-center gap-4">
            <div className="bg-white px-4 py-2 border border-slate-200 rounded-lg flat-shadow">
                <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest mr-2">Count:</span>
                <span className="text-sm font-bold text-indigo-600">{students.length}</span>
            </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
          <input 
            type="text" 
            placeholder="Search students..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm font-bold outline-none focus:border-indigo-600" 
          />
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden flat-shadow">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-[10px] font-bold uppercase tracking-widest text-slate-400 border-b border-slate-200">
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Email</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Settings</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredStudents.map((s) => (
              <tr key={s.id || s.email} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-slate-50 flex items-center justify-center text-slate-300 font-bold flat-icon">
                      {s.name.charAt(0)}
                    </div>
                    <p className="font-bold text-slate-800 text-sm">{s.name}</p>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm font-bold text-slate-500">
                  {s.email}
                </td>
                <td className="px-6 py-4 text-center">
                   <div className="px-2 py-0.5 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-full text-[10px] font-bold uppercase tracking-wide w-fit">
                    Active
                   </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 text-slate-300 hover:text-slate-500 rounded-lg transition-all">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
            
            {filteredStudents.length === 0 && (
              <tr>
                <td colSpan="4" className="px-6 py-20 text-center text-slate-300 font-bold">
                  No students found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Students;

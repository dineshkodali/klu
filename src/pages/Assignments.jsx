import React, { useState, useMemo, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  Pencil,
  Trash2,
  Book,
  Calendar
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { loadData, saveData, fmtDate, daysRelative, isOverdue, getCurrentUser, saveSubmission, loadSubmissions } from '../utils';

const Assignments = () => {
  const user = getCurrentUser();
  const isTeacher = user?.role === 'teacher';
  const [assignments, setAssignments] = useState(() => loadData());
  const [submissions, setSubmissions] = useState(() => loadSubmissions());
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const [submittingId, setSubmittingId] = useState(null);
  const [submissionText, setSubmissionText] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newAssignment, setNewAssignment] = useState({ title: '', subject: '', dueDate: '' });

  useEffect(() => {
    setSubmissions(loadSubmissions());
  }, []);

  const filteredAssignments = useMemo(() => {
    return assignments.filter(a => {
      const matchesSearch = a.title.toLowerCase().includes(search.toLowerCase()) || 
                          a.subject.toLowerCase().includes(search.toLowerCase());
      
      const sub = submissions.find(s => s.assignmentId === a.id && s.studentEmail === user.email);
      const isCompleted = a.completed || (sub && sub.status === 'graded');
      
      const matchesFilter = filter === 'all' || 
                          (filter === 'done' && isCompleted) || 
                          (filter === 'not-done' && !isCompleted);
      return matchesSearch && matchesFilter;
    });
  }, [assignments, submissions, search, filter, user.email]);

  const handleAdd = () => {
    if (!newAssignment.title || !newAssignment.subject || !newAssignment.dueDate) return alert('Please fill all parts.');
    const next = [...assignments, { 
        ...newAssignment, 
        id: Date.now().toString(36), 
        completed: false,
        createdBy: user.email 
    }];
    setAssignments(next);
    saveData(next);
    setShowAddModal(false);
    setNewAssignment({ title: '', subject: '', dueDate: '' });
  };

  const deleteAssignment = (id) => {
    if (window.confirm('Remove this work?')) {
      const next = assignments.filter(a => a.id !== id);
      setAssignments(next);
      saveData(next);
    }
  };

  const submitWork = () => {
    if (!submissionText.trim()) return alert('Please type your work.');
    saveSubmission({ 
      assignmentId: submittingId, 
      studentName: user.name, 
      studentEmail: user.email.toLowerCase(), 
      content: submissionText,
      status: 'submitted'
    });
    setSubmittingId(null);
    setSubmissionText('');
    setSubmissions(loadSubmissions());
    alert('Work sent successfully!');
  };

  const getSubmissionStatus = (assignmentId) => {
    const sub = submissions.find(s => s.assignmentId === assignmentId && s.studentEmail === user.email);
    if (!sub) return null;
    return sub.status; // 'submitted' or 'graded'
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto py-2">
      {/* Pop-ups */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 bg-slate-900/10 z-[100] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} className="bg-white w-full max-w-md rounded-xl p-8 border border-slate-200 flat-shadow space-y-6">
              <h3 className="text-xl font-bold text-slate-800">New Homework</h3>
              <div className="space-y-4">
                <input placeholder="Name of Work" value={newAssignment.title} onChange={e => setNewAssignment({...newAssignment, title: e.target.value})} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold outline-none focus:border-indigo-600" />
                <input placeholder="Class" value={newAssignment.subject} onChange={e => setNewAssignment({...newAssignment, subject: e.target.value})} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold outline-none focus:border-indigo-600" />
                <input type="date" value={newAssignment.dueDate} onChange={e => setNewAssignment({...newAssignment, dueDate: e.target.value})} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold outline-none focus:border-indigo-600" />
              </div>
              <div className="flex gap-2">
                <button onClick={() => setShowAddModal(false)} className="flex-1 py-3 bg-slate-50 text-slate-400 rounded-lg font-bold text-xs uppercase transition-all">Cancel</button>
                <button onClick={handleAdd} className="flex-1 py-3 bg-indigo-600 text-white rounded-lg font-bold text-xs uppercase shadow-sm transition-all">Save Work</button>
              </div>
            </motion.div>
          </div>
        )}

        {submittingId && (
          <div className="fixed inset-0 bg-slate-900/10 z-[100] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} className="bg-white w-full max-w-lg rounded-xl p-8 border border-slate-200 flat-shadow space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-slate-800">Send Your Work</h3>
                <button onClick={() => setSubmittingId(null)} className="text-slate-400 hover:text-slate-600"><Plus className="w-6 h-6 rotate-45" /></button>
              </div>
              <textarea value={submissionText} onChange={e => setSubmissionText(e.target.value)} placeholder="Type your school work here..." className="w-full h-48 p-4 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold outline-none focus:border-indigo-600 resize-none" />
              <button onClick={submitWork} className="w-full py-3.5 bg-indigo-600 text-white rounded-lg font-bold text-xs uppercase shadow-sm transition-all">Send Now</button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Academic task management</h2>
          <p className="text-slate-400 text-sm font-bold">{isTeacher ? 'Manage academic tasks' : 'View and submit your assignments'}</p>
        </div>
        {isTeacher && (
          <button onClick={() => setShowAddModal(true)} className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold text-xs uppercase tracking-widest flat-shadow transition-all">
            <Plus className="w-4 h-4" /> Add Homework
          </button>
        )}
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
          <input type="text" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm font-bold outline-none focus:border-indigo-600" />
        </div>
        <div className="flex gap-1 p-1 bg-slate-100 rounded-lg">
          {[
            { id: 'all', label: 'All' },
            { id: 'pending', label: 'Pending' },
            { id: 'completed', label: 'Completed' }
          ].map(f => (
            <button key={f.id} onClick={() => setFilter(f.id)} className={`px-4 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-widest transition-all ${filter === f.id ? 'bg-white text-indigo-600 flat-shadow' : 'text-slate-400 hover:text-slate-600'}`}>
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden flat-shadow">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-[10px] font-bold uppercase tracking-widest text-slate-400 border-b border-slate-200">
              <th className="px-6 py-4">Task Name</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">End Date</th>
              <th className="px-6 py-4 text-right">Settings</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredAssignments.map(a => {
              const status = getSubmissionStatus(a.id);
              const isGraded = a.completed || status === 'graded';
              const isSubmitted = status === 'submitted';
              
              return (
                <tr key={a.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 flat-icon ${isGraded ? 'bg-emerald-50 text-emerald-600' : isSubmitted ? 'bg-blue-50 text-blue-600' : 'bg-indigo-50 text-indigo-600'}`}>
                        <Book className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-800 text-sm leading-tight">{a.title}</p>
                        <p className="text-[10px] font-bold text-slate-300 uppercase tracking-wider mt-1">{a.subject}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${
                      isGraded ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 
                      isSubmitted ? 'bg-blue-50 text-blue-600 border-blue-100' : 
                      'bg-amber-50 text-amber-600 border-amber-100'
                    }`}>
                      {isGraded ? <CheckCircle className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                      {isGraded ? 'Marked' : isSubmitted ? 'Sent' : 'To Do'}
                    </div>
                  </td>
                  <td className="px-6 py-5 text-sm font-bold text-slate-600">
                    <div>
                      <p>{fmtDate(a.dueDate)}</p>
                      <p className={`text-[10px] font-bold uppercase tracking-widest mt-0.5 ${isOverdue(a.dueDate) && !isGraded ? 'text-rose-500' : 'text-slate-300'}`}>
                        {daysRelative(a.dueDate)}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right">
                    {isTeacher ? (
                      <div className="flex items-center justify-end gap-1">
                        <button className="p-2 text-slate-300 hover:text-indigo-600 hover:bg-slate-50 rounded-lg transition-colors"><Pencil className="w-4 h-4" /></button>
                        <button className="p-2 text-slate-300 hover:text-rose-600 hover:bg-slate-50 rounded-lg transition-colors" onClick={() => deleteAssignment(a.id)}><Trash2 className="w-4 h-4" /></button>
                      </div>
                    ) : (
                      <button 
                        onClick={() => setSubmittingId(a.id)}
                        disabled={isGraded || isSubmitted}
                        className={`px-6 py-2 rounded-lg font-bold text-[10px] uppercase tracking-widest transition-all ${
                          isGraded || isSubmitted ? 'bg-slate-50 text-slate-300' : 'bg-indigo-600 text-white hover:bg-indigo-700'
                        }`}
                      >
                        {isGraded ? 'Done' : isSubmitted ? 'Waiting' : 'Start Now'}
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}

            {filteredAssignments.length === 0 && (
              <tr>
                <td colSpan="4" className="px-6 py-20 text-center text-slate-300 font-bold">
                  <div className="flex flex-col items-center gap-3">
                    <AlertCircle className="w-10 h-10" />
                    <p>No homework found here.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Assignments;

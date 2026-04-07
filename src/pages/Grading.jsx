import React, { useState, useEffect } from 'react';
import { 
  CheckCircle, 
  Clock, 
  User, 
  FileText, 
  AlertCircle,
  Search,
  MessageSquare,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { loadSubmissions, updateSubmission, loadData, saveData } from '../utils';

const Grading = () => {
  const [submissions, setSubmissions] = useState(() => loadSubmissions());
  const [assignments, setAssignments] = useState(() => loadData());
  const [gradeValue, setGradeValue] = useState('');
  const [feedback, setFeedback] = useState('');
  const [selectedSubId, setSelectedSubId] = useState(null);

  useEffect(() => {
    // Robust load on every visit
    const allSubs = loadSubmissions();
    const allAssignments = loadData();
    setSubmissions(allSubs);
    setAssignments(allAssignments);
  }, []);

  const getAssignmentTitle = (id) => {
    return assignments.find(a => a.id === id)?.title || 'Work';
  };

  const handleGrade = (subId, assignmentId) => {
    if (!gradeValue) return alert('Please give a mark.');
    
    updateSubmission(subId, { 
      grade: gradeValue, 
      feedback: feedback, 
      status: 'graded' 
    });

    const updatedSubs = loadSubmissions();
    setSubmissions(updatedSubs);
    setSelectedSubId(null);
    setGradeValue('');
    setFeedback('');
    alert('Mark saved successfully!');
  };

  const selectedSub = submissions.find(s => s.id === selectedSubId);

  return (
    <div className="space-y-6 max-w-7xl mx-auto py-2">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Grade Work</h2>
          <p className="text-slate-400 font-bold text-sm">Evaluation portal for student tasks.</p>
        </div>
        <div className="flex gap-4">
            <div className="bg-white px-4 py-2 border border-slate-200 rounded-lg flat-shadow">
                <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest mr-2">Queue:</span>
                <span className="text-sm font-bold text-indigo-600">{submissions.filter(s => s.status === 'submitted').length} Pending</span>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between px-1">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Inbox</h4>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-300" />
              <input type="text" placeholder="Search..." className="pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold outline-none focus:border-indigo-600 w-48" />
            </div>
          </div>

          <div className="space-y-2">
            {submissions.map((s, i) => (
              <div 
                key={s.id}
                onClick={() => setSelectedSubId(s.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between group flat-shadow ${
                  selectedSubId === s.id 
                  ? 'bg-indigo-600 border-indigo-600 text-white' 
                  : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center flat-icon ${selectedSubId === s.id ? 'bg-white/10 text-white' : 'bg-slate-50 text-slate-300'}`}>
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <p className={`font-bold text-sm ${selectedSubId === s.id ? 'text-white' : 'text-slate-800'}`}>{s.studentName}</p>
                    <p className={`text-[10px] font-bold uppercase tracking-wider ${selectedSubId === s.id ? 'text-indigo-100' : 'text-slate-400'}`}>{getAssignmentTitle(s.assignmentId)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                   <div className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-widest border ${
                    selectedSubId === s.id ? 'bg-white/10 border-white/20 text-white' : 
                    s.status === 'graded' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-amber-50 text-amber-600 border-amber-100'
                   }`}>
                    {s.status === 'graded' ? 'Marked' : 'To Do'}
                   </div>
                   <ChevronRight className={`w-4 h-4 ${selectedSubId === s.id ? 'text-white' : 'text-slate-200'}`} />
                </div>
              </div>
            ))}

            {submissions.length === 0 && (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-16 text-center text-slate-300 font-bold flat-shadow">
                No submissions found.
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 sticky top-24">
          <AnimatePresence mode="wait">
            {selectedSub ? (
              <motion.div 
                key="panel"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm space-y-6 flat-shadow"
              >
                <div className="flex items-center gap-4 pb-6 border-b border-slate-100">
                  <div className="w-12 h-12 rounded-lg bg-slate-50 flex items-center justify-center text-indigo-600 flat-icon">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-800">Review</h4>
                    <p className="text-xs font-bold text-slate-400">{selectedSub.studentName}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-slate-50 rounded-lg border border-slate-100 text-sm text-slate-600 font-bold leading-relaxed italic">
                    "{selectedSub.content}"
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Grade</label>
                      <input 
                        placeholder="Grade" 
                        value={gradeValue}
                        onChange={e => setGradeValue(e.target.value)}
                        className="w-full p-3 bg-white border border-slate-200 rounded-lg text-sm font-bold focus:border-indigo-600 outline-none" 
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Date</label>
                      <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-400 flex items-center gap-2">
                        <Clock className="w-4 h-4" /> Today
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Feedback</label>
                    <textarea 
                      placeholder="Add evaluation notes..." 
                      value={feedback}
                      onChange={e => setFeedback(e.target.value)}
                      className="w-full h-32 p-3 bg-white border border-slate-200 rounded-lg text-sm font-bold focus:border-indigo-600 outline-none resize-none" 
                    />
                  </div>

                  <button 
                    onClick={() => handleGrade(selectedSub.id, selectedSub.assignmentId)}
                    className="w-full py-3.5 bg-indigo-600 text-white rounded-lg font-bold text-xs uppercase tracking-widest shadow-sm transition-all hover:bg-indigo-700 active:scale-[0.98]"
                  >
                    Save Grade
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="bg-slate-50 rounded-xl p-16 border border-slate-200 text-center flex flex-col items-center justify-center gap-3 py-32 flat-shadow">
                <AlertCircle className="w-10 h-10 text-slate-200" />
                <h4 className="text-sm font-bold text-slate-400">Select a student name to evaluate</h4>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Grading;

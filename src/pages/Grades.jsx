import React, { useState } from 'react';
import { 
  Trophy, 
  CheckCircle2, 
  Clock, 
  MessageSquare, 
  TrendingUp,
  FileText,
  AlertCircle
} from 'lucide-react';
import { motion } from 'framer-motion';
import { getCurrentUser, loadSubmissions, loadData, fmtDate } from '../utils';

const GradeCard = ({ sub, assignment }) => {
  const isGraded = sub.status === 'graded';

  return (
    <div className={`bg-white p-6 rounded-xl border transition-all hover:shadow-lg group relative overflow-hidden ${
        isGraded ? 'border-emerald-100 shadow-md shadow-emerald-50/50' : 'border-slate-200'
      }`}>
      {isGraded && (
          <div className="absolute top-0 right-0 p-4">
              <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center text-white shadow-md shadow-emerald-200">
                  <Trophy className="w-5 h-5" />
              </div>
          </div>
      )}

      <div className="space-y-6">
        <div>
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">
            <span className="px-2 py-0.5 bg-slate-50 rounded border border-slate-100">{assignment?.subject || 'Course'}</span>
            <span>•</span>
            <span>Submitted {fmtDate(sub.createdAt)}</span>
          </div>
          <h3 className="text-xl font-bold text-slate-800 tracking-tight leading-tight">{assignment?.title || 'Unknown Assignment'}</h3>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 bg-slate-50 p-4 rounded-lg border border-slate-100 flex-grow">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">My Submission</p>
            <p className="text-sm font-medium text-slate-600 line-clamp-2 italic">"{sub.content}"</p>
          </div>
          
          <div className={`w-full sm:w-28 flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-4 ${
            isGraded ? 'bg-emerald-50 border-emerald-200' : 'bg-slate-50 border-slate-200'
          }`}>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Score</p>
            <p className={`text-2xl font-bold ${isGraded ? 'text-emerald-600' : 'text-slate-300'}`}>
              {isGraded ? sub.grade : '--'}
            </p>
          </div>
        </div>

        {isGraded ? (
          <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-100/50 flex gap-4">
            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-indigo-600 shadow-sm shrink-0">
              <MessageSquare className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-1 leading-none">Instructor Feedback</p>
              <p className="text-sm font-semibold text-indigo-700 leading-relaxed">{sub.feedback || 'Evaluated successfully.'}</p>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3 px-4 py-3 bg-amber-50 text-amber-700 rounded-lg border border-amber-100 font-bold text-xs">
            <Clock className="w-4 h-4 animate-pulse" />
            Evaluation pending by instructor...
          </div>
        )}
      </div>
    </div>
  );
};

const Grades = () => {
  const user = getCurrentUser();
  const allSubmissions = loadSubmissions();
  const allAssignments = loadData();
  
  const mySubmissions = allSubmissions.filter(s => s.studentEmail === user.email);
  const gradedCount = mySubmissions.filter(s => s.status === 'graded').length;

  return (
    <div className="space-y-8 max-w-7xl mx-auto py-2">
      <div className="py-4">
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Academic Performance</h2>
        <p className="text-slate-400 font-bold text-sm">Official records of grades and faculty feedback.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white border border-slate-200 rounded-xl">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Evaluated Tasks</p>
              <p className="text-3xl font-bold text-slate-800">{gradedCount}</p>
          </div>
          <div className="p-6 bg-white border border-slate-200 rounded-xl">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">In Progress</p>
              <p className="text-3xl font-bold text-slate-800">{mySubmissions.length - gradedCount}</p>
          </div>
          <div className="p-6 bg-indigo-600 text-white rounded-xl shadow-lg shadow-indigo-100">
              <p className="text-xs font-bold text-indigo-200 uppercase tracking-widest mb-2">Overall Standing</p>
              <p className="text-3xl font-bold">Top 10%</p>
          </div>
      </div>

      <div className="space-y-6">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest px-1">Grade Reports</h3>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {mySubmissions.map((sub) => (
            <GradeCard 
              key={sub.id} 
              sub={sub} 
              assignment={allAssignments.find(a => a.id === sub.assignmentId)} 
            />
          ))}
          
          {mySubmissions.length === 0 && (
              <div className="lg:col-span-2 p-16 bg-slate-50 border border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-center gap-3">
                  <AlertCircle className="w-10 h-10 text-slate-200" />
                  <p className="text-sm text-slate-500 font-bold">No grades found in your records.</p>
              </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Grades;

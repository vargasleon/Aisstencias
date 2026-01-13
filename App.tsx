
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ClipboardList, BookOpen, Settings, Home, QrCode } from 'lucide-react';
import { loadState, saveState } from './utils/storage';
import { Group, Student, AttendanceRecord, AppState } from './types';

// Pages
import Dashboard from './pages/Dashboard';
import GroupDetail from './pages/GroupDetail';
import AttendanceScanner from './pages/AttendanceScanner';
import Reports from './pages/Reports';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(loadState());

  useEffect(() => {
    saveState(state);
  }, [state]);

  const addGroup = (group: Group) => {
    setState(prev => ({ ...prev, groups: [...prev.groups, group] }));
  };

  const deleteGroup = (id: string) => {
    setState(prev => ({
      ...prev,
      groups: prev.groups.filter(g => g.id !== id),
      students: prev.students.filter(s => s.groupId !== id),
      attendance: prev.attendance.filter(a => a.groupId !== id)
    }));
  };

  const addStudents = (newStudents: Student[]) => {
    setState(prev => ({ ...prev, students: [...prev.students, ...newStudents] }));
  };

  const deleteStudent = (id: string) => {
    setState(prev => ({
      ...prev,
      students: prev.students.filter(s => s.id !== id),
      attendance: prev.attendance.filter(a => a.studentId !== id)
    }));
  };

  const markAttendance = (groupId: string, studentId: string, date: string) => {
    setState(prev => {
      const exists = prev.attendance.find(a => a.date === date && a.studentId === studentId);
      if (exists) return prev;
      return {
        ...prev,
        attendance: [...prev.attendance, { date, groupId, studentId, isPresent: true }]
      };
    });
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
        {/* Mobile Navigation Bar */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around p-3 z-50 shadow-lg">
          <Link to="/" className="flex flex-col items-center text-slate-600 hover:text-emerald-600">
            <Home size={20} />
            <span className="text-[10px] mt-1 font-medium">Inicio</span>
          </Link>
          <Link to="/reports" className="flex flex-col items-center text-slate-600 hover:text-emerald-600">
            <ClipboardList size={20} />
            <span className="text-[10px] mt-1 font-medium">Reportes</span>
          </Link>
        </nav>

        {/* Desktop Sidebar */}
        <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200 h-screen sticky top-0">
          <div className="p-6 flex items-center gap-2">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-100">
              <QrCode className="text-white" size={20} />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent italic">Asistenciasqr</h1>
          </div>
          
          <div className="px-4 py-2 space-y-2">
            <Link to="/" className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 rounded-xl transition-all">
              <Home size={20} />
              <span className="font-semibold">Escritorio</span>
            </Link>
            <Link to="/reports" className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 rounded-xl transition-all">
              <ClipboardList size={20} />
              <span className="font-semibold">Reportes PDF</span>
            </Link>
          </div>

          <div className="mt-auto p-4 border-t border-slate-100">
            <div className="flex items-center gap-3 px-4 py-3 text-slate-400">
              <Settings size={20} />
              <span className="font-medium text-sm italic">Gestión Escolar</span>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-4 md:p-8 pb-24 md:pb-8 max-w-7xl mx-auto w-full">
          <Routes>
            <Route path="/" element={<Dashboard groups={state.groups} onAddGroup={addGroup} onDeleteGroup={deleteGroup} />} />
            <Route path="/group/:id" element={<GroupDetail 
                groups={state.groups} 
                students={state.students} 
                onAddStudents={addStudents} 
                onDeleteStudent={deleteStudent} 
              />} 
            />
            <Route path="/scanner/:groupId" element={<AttendanceScanner 
                groups={state.groups} 
                students={state.students} 
                onMarkAttendance={markAttendance}
                attendanceRecords={state.attendance}
              />} 
            />
            <Route path="/reports" element={<Reports state={state} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;

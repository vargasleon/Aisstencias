
export interface Group {
  id: string;
  name: string;
  turn: 'Matutino' | 'Vespertino' | 'Nocturno';
  subject: string;
  teacherName: string;
}

export interface Student {
  id: string;
  groupId: string;
  fullName: string;
  matricula: string;
}

export interface AttendanceRecord {
  date: string; // ISO String (YYYY-MM-DD)
  groupId: string;
  studentId: string;
  isPresent: boolean;
}

export interface AppState {
  groups: Group[];
  students: Student[];
  attendance: AttendanceRecord[];
}

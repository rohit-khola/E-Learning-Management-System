import { createContext, useContext, useState, useEffect } from 'react';
import { subjects, users } from '../data/demoData';
const DataContext = createContext(null);
export const useData = () => useContext(DataContext);
export function DataProvider({ children }) {
  const [courses, setCourses] = useState(() => {
    try { const saved = JSON.parse(localStorage.getItem('edulearn-courses')); return Array.isArray(saved) ? saved : subjects; }
    catch { return subjects; }
  });
  useEffect(() => { localStorage.setItem('edulearn-courses', JSON.stringify(courses)); }, [courses]);
  function addCourse({name, description, teacherId}) {
    setCourses(old => [...old, {id: crypto.randomUUID(), name, description, teacherId, color:'#3b82f6', chapters:[]}]);
  }
  function addChapter(courseId, title, content) {
    // Escape user input: original lessons contain trusted HTML, new lessons are plain text.
    const safe = content.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>');
    setCourses(old => old.map(c => c.id === courseId ? {...c, chapters:[...c.chapters,{id:crypto.randomUUID(), title, content:`<p>${safe}</p>`}]} : c));
  }
  const enrolled = courseId => users.students.filter(s => s.enrolledSubjects.includes(courseId));
  const visibleCourses = user => courses.filter(c => user.role === 'admin' || (user.role === 'teacher' ? c.teacherId === user.id : user.enrolledSubjects.includes(c.id)));
  return <DataContext.Provider value={{courses, users, enrolled, visibleCourses, addCourse, addChapter}}>{children}</DataContext.Provider>;
}

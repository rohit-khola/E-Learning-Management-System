import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BookOpen, Users, GraduationCap, ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import DashboardLayout from '../components/shared/DashboardLayout';
import { Card } from '../components/shared/Card';
const button = 'inline-block bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700';
const field = 'w-full border border-slate-300 rounded-lg p-3';
function CourseCards({courses}) {
  const {user} = useAuth(); const {enrolled,users} = useData();
  return <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{courses.map(c => <Card key={c.id} hover>
    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white mb-4" style={{backgroundColor:c.color}}><BookOpen /></div>
    <h2 className="text-lg font-semibold">{c.name}</h2><p className="text-text-secondary my-2">{c.description}</p>
    <p className="text-sm text-text-muted">{users.teachers.find(t=>t.id===c.teacherId)?.name || 'Unassigned'} · {c.chapters.length} chapters</p>
    {user.role !== 'student' && <p className="text-sm mt-2">{enrolled(c.id).length} enrolled students</p>}
    <Link className={`${button} mt-5`} to={`/${user.role}/content/${c.id}`}>Open course</Link>
  </Card>)}{!courses.length && <p>No courses available.</p>}</div>;
}
export function Dashboard() {
  const {user} = useAuth(); const {visibleCourses,users,enrolled} = useData(); const courses=visibleCourses(user);
  const count = new Set(courses.flatMap(c=>enrolled(c.id).map(s=>s.id))).size;
  const stats = [['Courses',courses.length,BookOpen], ...(user.role==='student'?[]:[['Students',user.role==='admin'?users.students.length:count,Users]]), ...(user.role==='admin'?[['Teachers',users.teachers.length,GraduationCap]]:[])];
  return <DashboardLayout title="Dashboard"><h2 className="text-2xl font-bold mb-1">Welcome, {user.name}</h2><p className="text-text-secondary mb-6">Your {user.role} portal</p>
    <div className="grid gap-4 sm:grid-cols-3 mb-8">{stats.map(([label,value,Icon])=><Card key={label}><Icon className="text-primary-600 mb-2"/><p className="text-text-secondary">{label}</p><p className="text-3xl font-bold">{value}</p></Card>)}</div>
    <h2 className="text-xl font-semibold mb-4">{user.role==='admin'?'All courses':'My courses'}</h2><CourseCards courses={courses}/></DashboardLayout>;
}
export function Courses() {
  const {user}=useAuth(); const {visibleCourses,users,addCourse}=useData(); const [open,setOpen]=useState(false);
  function submit(e){e.preventDefault();const f=new FormData(e.currentTarget);const name=f.get('name').trim(),description=f.get('description').trim();if(!name||!description)return;addCourse({name,description,teacherId:f.get('teacher')});setOpen(false);}
  return <DashboardLayout title="Courses">{user.role==='admin' && <div className="mb-5"><button className={button} onClick={()=>setOpen(!open)}>{open?'Cancel':'Add course'}</button>{open&&<Card className="mt-4"><form onSubmit={submit} className="space-y-3"><label className="block">Course name<input required name="name" className={field}/></label><label className="block">Description<textarea required name="description" className={field}/></label><label className="block">Teacher<select required name="teacher" className={field}>{users.teachers.map(t=><option key={t.id} value={t.id}>{t.name}</option>)}</select></label><button className={button}>Save course</button></form></Card>}</div>}<CourseCards courses={visibleCourses(user)}/></DashboardLayout>;
}
export function CourseDetail(){
  const {user}=useAuth();const {visibleCourses,enrolled,addChapter}=useData();const {courseId}=useParams();const course=visibleCourses(user).find(c=>c.id===courseId);const [open,setOpen]=useState(false);
  if(!course)return <DashboardLayout title="Course"><p>Course not available.</p><Link to={`/${user.role}/content`}>Back to courses</Link></DashboardLayout>;
  function submit(e){e.preventDefault();const f=new FormData(e.currentTarget);const title=f.get('title').trim(),content=f.get('content').trim();if(!title||!content)return;addChapter(course.id,title,content);setOpen(false);}
  return <DashboardLayout title={course.name}><Link className="text-primary-600" to={`/${user.role}/content`}>← Back to courses</Link><Card className="my-5"><h2 className="text-xl font-bold">{course.name}</h2><p>{course.description}</p>{user.role!=='student'&&<p className="mt-2">{enrolled(course.id).length} enrolled students</p>}</Card>
    <h2 className="font-semibold text-lg mb-3">Chapters</h2><Card>{course.chapters.map((ch,i)=><Link key={ch.id} className="flex items-center justify-between border-b border-slate-100 py-4 hover:text-primary-600" to={`/${user.role}/content/${course.id}/${ch.id}`}><span>{i+1}. {ch.title}</span><ChevronRight size={18}/></Link>)}{!course.chapters.length&&<p>No chapters yet.</p>}</Card>
    {user.role!=='student'&&<div className="mt-5"><button className={button} onClick={()=>setOpen(!open)}>{open?'Cancel':'Add chapter'}</button>{open&&<Card className="mt-4"><form onSubmit={submit} className="space-y-3"><label className="block">Chapter title<input required name="title" className={field}/></label><label className="block">Learning content<textarea required name="content" rows={6} className={field}/></label><button className={button}>Save chapter</button></form></Card>}</div>}</DashboardLayout>;
}
export function Lesson(){
  const {user}=useAuth();const {visibleCourses}=useData();const {courseId,chapterId}=useParams();const course=visibleCourses(user).find(c=>c.id===courseId);const i=course?.chapters.findIndex(ch=>ch.id===chapterId)??-1;const chapter=course?.chapters[i];const base=`/${user.role}/content/${courseId}`;
  return <DashboardLayout title={chapter?.title||'Chapter'}><Link className="text-primary-600" to={course?base:`/${user.role}/content`}>← Back to courses</Link>{chapter?<><Card className="my-5"><article className="lesson" dangerouslySetInnerHTML={{__html:chapter.content}}/></Card><div className="flex justify-between">{i>0?<Link className={button} to={`${base}/${course.chapters[i-1].id}`}>Previous chapter</Link>:<span/>}{i+1<course.chapters.length&&<Link className={button} to={`${base}/${course.chapters[i+1].id}`}>Next chapter</Link>}</div></>:<p>Chapter not available.</p>}</DashboardLayout>;
}
export function People(){
  const {user}=useAuth();const {users,visibleCourses,enrolled}=useData();const students=user.role==='admin'?users.students:[...new Map(visibleCourses(user).flatMap(c=>enrolled(c.id)).map(s=>[s.id,s])).values()];
  function table(title,people){return <Card className="mb-5"><h2 className="text-lg font-semibold mb-4">{title}</h2><div className="overflow-x-auto"><table className="w-full text-left"><thead><tr className="bg-slate-50"><th className="p-3">Name</th><th className="p-3">Email</th><th className="p-3">Role</th></tr></thead><tbody>{people.map(p=><tr key={p.id} className="border-b border-slate-100"><td className="p-3">{p.name}</td><td className="p-3">{p.email}</td><td className="p-3 capitalize">{p.role}</td></tr>)}</tbody></table>{!people.length&&<p className="p-3">No users found.</p>}</div></Card>}
  return <DashboardLayout title={user.role==='admin'?'User Management':'Students'}>{table('Students',students)}{user.role==='admin'&&table('Teachers',users.teachers)}</DashboardLayout>;
}

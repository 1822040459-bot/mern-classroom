import { Link } from 'react-router-dom';
import { STATUS_LABELS } from '../utils/format.js';

export default function CourseCard({ course, children }) {
  const isOpen = course.status === 'open';

  return (
    <article className="card flex flex-col">
      <div className="flex items-start justify-between gap-2">
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
          {course.category}
        </span>
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
            isOpen ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
          }`}
        >
          {STATUS_LABELS[course.status]}
        </span>
      </div>
      <h2 className="mt-3 text-lg font-semibold text-slate-900">
        <Link to={`/courses/${course._id}`} className="hover:text-blue-700">
          {course.title}
        </Link>
      </h2>
      <p className="mt-1 text-sm text-slate-500">Giảng viên: {course.teacher?.name ?? 'Chưa rõ'}</p>
      {course.description && (
        <p className="mt-2 line-clamp-3 text-sm text-slate-600">{course.description}</p>
      )}
      {children && <div className="mt-auto pt-4">{children}</div>}
    </article>
  );
}

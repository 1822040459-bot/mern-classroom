import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import CourseCard from '../components/CourseCard.jsx';
import { fetchMyEnrollments } from '../store/slices/coursesSlice.js';
import { formatDateTime } from '../utils/format.js';

export default function MyCoursesPage() {
  const dispatch = useDispatch();
  const { myEnrollments, loading, error } = useSelector((state) => state.courses);

  useEffect(() => {
    dispatch(fetchMyEnrollments());
  }, [dispatch]);

  const enrollments = myEnrollments.filter((enrollment) => enrollment.course);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Khóa học của tôi</h1>
        <p className="text-sm text-slate-500">Các khóa học bạn đã đăng ký.</p>
      </div>

      {error && (
        <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {loading && enrollments.length === 0 && <p className="text-slate-500">Đang tải...</p>}
      {!loading && enrollments.length === 0 && !error && (
        <p className="text-slate-500">
          Bạn chưa đăng ký khóa học nào.{' '}
          <Link to="/" className="text-blue-700 hover:underline">
            Xem danh mục khóa học
          </Link>
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {enrollments.map((enrollment) => (
          <CourseCard key={enrollment._id} course={enrollment.course}>
            <p className="text-sm text-slate-500">Đăng ký ngày {formatDateTime(enrollment.enrolledAt)}</p>
          </CourseCard>
        ))}
      </div>
    </div>
  );
}

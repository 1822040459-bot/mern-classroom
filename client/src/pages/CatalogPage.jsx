import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import CourseCard from '../components/CourseCard.jsx';
import { enrollInCourse, fetchCourses, fetchMyEnrollments } from '../store/slices/coursesSlice.js';
import { canCreateCourse } from '../utils/roles.js';

export default function CatalogPage() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const { list, myEnrollments, loading, error } = useSelector((state) => state.courses);
  const isStudent = user.role === 'student';

  useEffect(() => {
    dispatch(fetchCourses());
    if (isStudent) {
      dispatch(fetchMyEnrollments());
    }
  }, [dispatch, isStudent]);

  const enrolledIds = new Set(myEnrollments.map((enrollment) => enrollment.course?._id));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Danh mục khóa học</h1>
          <p className="text-sm text-slate-500">Khám phá các khóa học trong hệ thống.</p>
        </div>
        {canCreateCourse(user) && (
          <Link to="/courses/new" className="btn-primary">
            + Tạo khóa học
          </Link>
        )}
      </div>

      {error && (
        <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {loading && list.length === 0 && <p className="text-slate-500">Đang tải khóa học...</p>}
      {!loading && list.length === 0 && !error && (
        <p className="text-slate-500">Chưa có khóa học nào.</p>
      )}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((course) => {
          const isEnrolled = enrolledIds.has(course._id);
          return (
            <CourseCard key={course._id} course={course}>
              {isStudent &&
                (isEnrolled ? (
                  <span className="text-sm font-medium text-emerald-700">Đã đăng ký</span>
                ) : course.status === 'open' ? (
                  <button
                    type="button"
                    onClick={() => dispatch(enrollInCourse(course._id))}
                    className="btn-primary w-full"
                  >
                    Đăng ký học
                  </button>
                ) : (
                  <span className="text-sm text-slate-500">Khóa học đã đóng</span>
                ))}
            </CourseCard>
          );
        })}
      </div>
    </div>
  );
}

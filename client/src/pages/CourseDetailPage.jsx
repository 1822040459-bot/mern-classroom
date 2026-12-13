import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
import AssignmentForm from '../components/AssignmentForm.jsx';
import {
  deleteAssignment,
  deleteCourse,
  enrollInCourse,
  fetchAssignments,
  fetchCourse,
  fetchMyEnrollments,
} from '../store/slices/coursesSlice.js';
import { STATUS_LABELS, formatDateTime } from '../utils/format.js';
import { canManageCourse } from '../utils/roles.js';

export default function CourseDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const { current: course, assignments, myEnrollments, error } = useSelector(
    (state) => state.courses
  );
  const isStudent = user.role === 'student';

  useEffect(() => {
    dispatch(fetchCourse(id));
    dispatch(fetchAssignments(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (isStudent) {
      dispatch(fetchMyEnrollments());
    }
  }, [dispatch, isStudent]);

  const isLoaded = course?._id === id;
  if (!isLoaded) {
    return <p className="py-16 text-center text-slate-500">{error ?? 'Đang tải khóa học...'}</p>;
  }

  const isEnrolled = myEnrollments.some((enrollment) => enrollment.course?._id === id);
  const canEnroll = isStudent && course.status === 'open' && !isEnrolled;
  const canManage = canManageCourse(user, course);

  const handleDeleteCourse = async () => {
    if (!window.confirm('Xóa khóa học này? Bài tập và đăng ký liên quan cũng sẽ bị xóa.')) {
      return;
    }
    const result = await dispatch(deleteCourse(id));
    if (deleteCourse.fulfilled.match(result)) {
      navigate('/', { replace: true });
    }
  };

  const handleDeleteAssignment = (assignmentId) => {
    if (window.confirm('Xóa bài tập này?')) {
      dispatch(deleteAssignment(assignmentId));
    }
  };

  return (
    <div className="space-y-6">
      <Link to="/" className="text-sm text-blue-700 hover:underline">
        ← Quay lại danh mục khóa học
      </Link>

      {error && (
        <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      <section className="card">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">
              {course.category} · {STATUS_LABELS[course.status]}
            </p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900">{course.title}</h1>
            <p className="mt-1 text-sm text-slate-600">Giảng viên: {course.teacher?.name ?? 'Chưa rõ'}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {canEnroll && (
              <button type="button" onClick={() => dispatch(enrollInCourse(id))} className="btn-primary">
                Đăng ký học
              </button>
            )}
            {isEnrolled && <span className="text-sm font-medium text-emerald-700">Bạn đã đăng ký khóa học này</span>}
            {canManage && (
              <button type="button" onClick={handleDeleteCourse} className="btn-danger">
                Xóa khóa học
              </button>
            )}
          </div>
        </div>
        {course.description && (
          <p className="mt-4 whitespace-pre-line text-slate-700">{course.description}</p>
        )}
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900">Bài tập</h2>
        {assignments.length === 0 ? (
          <p className="text-slate-500">Chưa có bài tập nào.</p>
        ) : (
          <ul className="space-y-3">
            {assignments.map((assignment) => (
              <li
                key={assignment._id}
                className="card flex flex-wrap items-start justify-between gap-3 !p-4"
              >
                <div>
                  <h3 className="font-semibold text-slate-900">{assignment.title}</h3>
                  {assignment.description && (
                    <p className="mt-1 text-sm text-slate-600">{assignment.description}</p>
                  )}
                  <p className="mt-2 text-sm text-slate-500">
                    Hạn nộp: {formatDateTime(assignment.dueDate)} · Điểm tối đa: {assignment.maxScore}
                  </p>
                </div>
                {canManage && (
                  <button
                    type="button"
                    onClick={() => handleDeleteAssignment(assignment._id)}
                    className="btn-danger"
                  >
                    Xóa
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}

        {canManage && (
          <div className="card">
            <h3 className="mb-4 font-semibold text-slate-900">Thêm bài tập mới</h3>
            <AssignmentForm courseId={id} />
          </div>
        )}
      </section>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { clearError, createCourse } from '../store/slices/coursesSlice.js';

const emptyForm = { title: '', category: '', description: '', status: 'open' };

export default function CreateCoursePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.courses);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(createCourse(form));
    if (createCourse.fulfilled.match(result)) {
      navigate(`/courses/${result.payload._id}`, { replace: true });
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Tạo khóa học mới</h1>
        <p className="text-sm text-slate-500">Khóa học sẽ được gán cho tài khoản của bạn làm giảng viên.</p>
      </div>

      <form onSubmit={handleSubmit} className="card grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="field-label" htmlFor="course-title">Tên khóa học</label>
          <input
            id="course-title"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
            className="input-field"
          />
        </div>
        <div>
          <label className="field-label" htmlFor="course-category">Danh mục</label>
          <input
            id="course-category"
            name="category"
            value={form.category}
            onChange={handleChange}
            required
            className="input-field"
          />
        </div>
        <div>
          <label className="field-label" htmlFor="course-status">Trạng thái</label>
          <select
            id="course-status"
            name="status"
            value={form.status}
            onChange={handleChange}
            className="input-field"
          >
            <option value="open">Đang mở</option>
            <option value="closed">Đã đóng</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="field-label" htmlFor="course-description">Mô tả</label>
          <textarea
            id="course-description"
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={4}
            className="input-field"
          />
        </div>

        {error && (
          <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-700 sm:col-span-2">
            {error}
          </p>
        )}

        <div className="flex flex-wrap gap-3 sm:col-span-2">
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? 'Đang lưu...' : 'Tạo khóa học'}
          </button>
          <Link to="/" className="btn-secondary">
            Hủy
          </Link>
        </div>
      </form>
    </div>
  );
}

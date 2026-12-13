import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createAssignment } from '../store/slices/coursesSlice.js';

const emptyForm = { title: '', description: '', dueDate: '', maxScore: '100' };

export default function AssignmentForm({ courseId }) {
  const dispatch = useDispatch();
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const result = await dispatch(
      createAssignment({
        courseId,
        body: {
          title: form.title,
          description: form.description,
          dueDate: new Date(form.dueDate).toISOString(),
          maxScore: Number(form.maxScore),
        },
      })
    );
    setSaving(false);
    if (createAssignment.fulfilled.match(result)) {
      setForm(emptyForm);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label className="field-label" htmlFor="assignment-title">Tiêu đề bài tập</label>
        <input
          id="assignment-title"
          name="title"
          value={form.title}
          onChange={handleChange}
          required
          className="input-field"
        />
      </div>
      <div className="sm:col-span-2">
        <label className="field-label" htmlFor="assignment-description">Mô tả</label>
        <textarea
          id="assignment-description"
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={3}
          className="input-field"
        />
      </div>
      <div>
        <label className="field-label" htmlFor="assignment-due">Hạn nộp</label>
        <input
          id="assignment-due"
          name="dueDate"
          type="datetime-local"
          value={form.dueDate}
          onChange={handleChange}
          required
          className="input-field"
        />
      </div>
      <div>
        <label className="field-label" htmlFor="assignment-score">Điểm tối đa</label>
        <input
          id="assignment-score"
          name="maxScore"
          type="number"
          min="0"
          value={form.maxScore}
          onChange={handleChange}
          required
          className="input-field"
        />
      </div>
      <div className="sm:col-span-2">
        <button type="submit" disabled={saving} className="btn-primary">
          {saving ? 'Đang lưu...' : 'Thêm bài tập'}
        </button>
      </div>
    </form>
  );
}

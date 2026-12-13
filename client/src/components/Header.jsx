import { useDispatch, useSelector } from 'react-redux';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { logout } from '../store/slices/authSlice.js';
import { ROLE_LABELS, canCreateCourse } from '../utils/roles.js';

const navLinkClass = ({ isActive }) =>
  `rounded-md px-3 py-2 text-sm font-medium ${
    isActive ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-100'
  }`;

export default function Header() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login', { replace: true });
  };

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between">
        <Link to="/" className="text-lg font-bold text-blue-700">
          Lớp học trực tuyến
        </Link>
        <nav className="flex flex-wrap items-center gap-1">
          <NavLink to="/" end className={navLinkClass}>
            Khóa học
          </NavLink>
          {user.role === 'student' && (
            <NavLink to="/my-courses" className={navLinkClass}>
              Khóa học của tôi
            </NavLink>
          )}
          {canCreateCourse(user) && (
            <NavLink to="/courses/new" className={navLinkClass}>
              Tạo khóa học
            </NavLink>
          )}
          <span className="mx-2 hidden text-sm text-slate-500 lg:inline">
            {user.name} · {ROLE_LABELS[user.role]}
          </span>
          <button type="button" onClick={handleLogout} className="btn-secondary ml-1">
            Đăng xuất
          </button>
        </nav>
      </div>
    </header>
  );
}

export const ROLE_LABELS = {
  admin: 'Quản trị viên',
  teacher: 'Giảng viên',
  student: 'Học viên',
};

export const canCreateCourse = (user) => user?.role === 'admin' || user?.role === 'teacher';

export const canManageCourse = (user, course) =>
  Boolean(user && course) && (user.role === 'admin' || course.teacher?._id === user._id);

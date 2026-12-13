import { AppError } from './AppError.js';

export function assertCanManage(user, ownerId) {
  if (user.role === 'admin' || String(ownerId) === String(user._id)) {
    return;
  }
  throw new AppError('Bạn không có quyền thực hiện thao tác này', 403);
}

import { AppError } from './AppError.js';

const isMissing = (value) =>
  value === undefined || value === null || (typeof value === 'string' && value.trim() === '');

export function requireFields(body, fields) {
  if (fields.some((field) => isMissing(body?.[field]))) {
    throw new AppError('Vui lòng nhập đầy đủ thông tin bắt buộc', 400);
  }
}

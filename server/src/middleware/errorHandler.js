import { AppError } from '../utils/AppError.js';

export function notFound(req, res, next) {
  next(new AppError(`Không tìm thấy đường dẫn: ${req.originalUrl}`, 404));
}

export function errorHandler(err, req, res, next) {
  let statusCode = err.statusCode || 500;
  let message = err.message;

  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((e) => e.message)
      .join(', ');
  } else if (err.name === 'CastError') {
    if (err.path === '_id') {
      statusCode = 404;
      message = 'Không tìm thấy dữ liệu';
    } else {
      statusCode = 400;
      message = `Giá trị không hợp lệ: ${err.path}`;
    }
  } else if (err.code === 11000) {
    statusCode = 409;
    message = 'Dữ liệu đã tồn tại';
  } else if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn';
  } else if (err.type === 'entity.parse.failed') {
    statusCode = 400;
    message = 'Dữ liệu JSON không hợp lệ';
  }

  if (statusCode >= 500) {
    console.error(err);
    message = 'Lỗi máy chủ, vui lòng thử lại sau';
  }

  res.status(statusCode).json({ message });
}

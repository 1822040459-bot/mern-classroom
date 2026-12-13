import Course from '../models/Course.js';
import { AppError } from './AppError.js';

export async function getCourseOrFail(id) {
  const course = await Course.findById(id);
  if (!course) {
    throw new AppError('Không tìm thấy khóa học', 404);
  }
  return course;
}

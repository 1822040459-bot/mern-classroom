import Enrollment from '../models/Enrollment.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { getCourseOrFail } from '../utils/getCourseOrFail.js';
import { requireFields } from '../utils/validate.js';

const populateCourse = {
  path: 'course',
  populate: { path: 'teacher', select: 'name' },
};

export const enroll = asyncHandler(async (req, res) => {
  requireFields(req.body, ['courseId']);
  const course = await getCourseOrFail(req.body.courseId);

  if (course.status !== 'open') {
    throw new AppError('Khóa học đã đóng, không thể đăng ký', 400);
  }

  let enrollment;
  try {
    enrollment = await Enrollment.create({ student: req.user._id, course: course._id });
  } catch (err) {
    if (err.code === 11000) {
      throw new AppError('Bạn đã đăng ký khóa học này', 409);
    }
    throw err;
  }
  await enrollment.populate(populateCourse);

  res.status(201).json(enrollment);
});

export const listMyEnrollments = asyncHandler(async (req, res) => {
  const enrollments = await Enrollment.find({ student: req.user._id })
    .sort({ enrolledAt: -1 })
    .populate(populateCourse);
  res.json(enrollments);
});

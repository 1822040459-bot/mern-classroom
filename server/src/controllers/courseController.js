import Assignment from '../models/Assignment.js';
import Course from '../models/Course.js';
import Enrollment from '../models/Enrollment.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { getCourseOrFail } from '../utils/getCourseOrFail.js';
import { assertCanManage } from '../utils/permissions.js';
import { requireFields } from '../utils/validate.js';

const EDITABLE_FIELDS = ['title', 'description', 'category', 'status'];

export const listCourses = asyncHandler(async (req, res) => {
  const courses = await Course.find().sort({ createdAt: -1 }).populate('teacher', 'name');
  res.json(courses);
});

export const getCourse = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id).populate('teacher', 'name');
  if (!course) {
    throw new AppError('Không tìm thấy khóa học', 404);
  }
  res.json(course);
});

export const createCourse = asyncHandler(async (req, res) => {
  requireFields(req.body, ['title', 'category']);
  const { title, description, category, status } = req.body;

  const course = await Course.create({
    title,
    description,
    category,
    status,
    teacher: req.user._id,
  });
  await course.populate('teacher', 'name');

  res.status(201).json(course);
});

export const updateCourse = asyncHandler(async (req, res) => {
  const course = await getCourseOrFail(req.params.id);
  assertCanManage(req.user, course.teacher);

  for (const field of EDITABLE_FIELDS) {
    if (req.body[field] !== undefined) {
      course[field] = req.body[field];
    }
  }
  await course.save();
  await course.populate('teacher', 'name');

  res.json(course);
});

export const deleteCourse = asyncHandler(async (req, res) => {
  const course = await getCourseOrFail(req.params.id);
  assertCanManage(req.user, course.teacher);

  await Promise.all([
    Course.deleteOne({ _id: course._id }),
    Assignment.deleteMany({ course: course._id }),
    Enrollment.deleteMany({ course: course._id }),
  ]);

  res.status(204).end();
});

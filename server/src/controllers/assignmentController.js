import Assignment from '../models/Assignment.js';
import Course from '../models/Course.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { getCourseOrFail } from '../utils/getCourseOrFail.js';
import { assertCanManage } from '../utils/permissions.js';
import { requireFields } from '../utils/validate.js';

export const listAssignments = asyncHandler(async (req, res) => {
  await getCourseOrFail(req.params.courseId);
  const assignments = await Assignment.find({ course: req.params.courseId }).sort({ dueDate: 1 });
  res.json(assignments);
});

export const createAssignment = asyncHandler(async (req, res) => {
  const course = await getCourseOrFail(req.params.courseId);
  assertCanManage(req.user, course.teacher);
  requireFields(req.body, ['title', 'dueDate', 'maxScore']);

  const { title, description, dueDate, maxScore } = req.body;
  const assignment = await Assignment.create({
    course: course._id,
    title,
    description,
    dueDate,
    maxScore,
    createdBy: req.user._id,
  });

  res.status(201).json(assignment);
});

export const deleteAssignment = asyncHandler(async (req, res) => {
  const assignment = await Assignment.findById(req.params.id);
  if (!assignment) {
    throw new AppError('Không tìm thấy bài tập', 404);
  }

  const course = await Course.findById(assignment.course);
  assertCanManage(req.user, course?.teacher ?? assignment.createdBy);

  await assignment.deleteOne();
  res.status(204).end();
});

import { Router } from 'express';
import {
  listAssignments,
  createAssignment,
  deleteAssignment,
} from '../controllers/assignmentController.js';
import { authenticate, authorize } from '../middleware/auth.js';

export const courseAssignmentRoutes = Router({ mergeParams: true });
courseAssignmentRoutes.use(authenticate);
courseAssignmentRoutes.get('/', listAssignments);
courseAssignmentRoutes.post('/', authorize('admin', 'teacher'), createAssignment);

export const assignmentRoutes = Router();
assignmentRoutes.use(authenticate);
assignmentRoutes.delete('/:id', authorize('admin', 'teacher'), deleteAssignment);

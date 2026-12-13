import { Router } from 'express';
import { enroll, listMyEnrollments } from '../controllers/enrollmentController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

router.use(authenticate);

router.post('/', authorize('student'), enroll);
router.get('/mine', listMyEnrollments);

export default router;

import 'dotenv/config';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDB } from '../src/config/db.js';
import User from '../src/models/User.js';
import Course from '../src/models/Course.js';
import Enrollment from '../src/models/Enrollment.js';
import Assignment from '../src/models/Assignment.js';

const DEMO_PASSWORD = '123456';

async function seed() {
  await connectDB();

  await Promise.all([
    User.deleteMany({}),
    Course.deleteMany({}),
    Enrollment.deleteMany({}),
    Assignment.deleteMany({}),
  ]);

  const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 10);
  const [admin, teacher] = await User.insertMany([
    { name: 'Quản trị viên', email: 'admin@local.test', passwordHash, role: 'admin' },
    { name: 'Trần Sơn Hải', email: 'tran.sonhai@local.test', passwordHash, role: 'teacher' },
    { name: 'Đông', email: 'dong@local.test', passwordHash, role: 'student' },
    { name: 'Thắng', email: 'thang@local.test', passwordHash, role: 'student' },
    { name: 'Khoa', email: 'khoa@local.test', passwordHash, role: 'student' },
  ]);

  const [courseReact, courseDb] = await Course.insertMany([
    {
      title: 'Lập trình React cơ bản',
      description: 'Làm quen với component, state và hooks trong React.',
      category: 'Lập trình',
      status: 'open',
      teacher: teacher._id,
    },
    {
      title: 'Cơ sở dữ liệu với MongoDB',
      description: 'Thiết kế schema và truy vấn dữ liệu với Mongoose.',
      category: 'Cơ sở dữ liệu',
      status: 'open',
      teacher: teacher._id,
    },
  ]);

  await Assignment.create({
    course: courseReact._id,
    title: 'Bài tập 1: Xây dựng component danh sách',
    description: 'Tạo component hiển thị danh sách khóa học từ dữ liệu giả.',
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    maxScore: 100,
    createdBy: teacher._id,
  });

  console.log('Đã tạo dữ liệu mẫu:');
  console.log(`  Quản trị: ${admin.email}`);
  console.log(`  Giảng viên: ${teacher.email}`);
  console.log(`  Khóa học: ${courseReact.title}, ${courseDb.title}`);
  console.log(`  Mật khẩu tất cả tài khoản demo: ${DEMO_PASSWORD}`);
}

seed()
  .catch((err) => {
    console.error('Seed thất bại:', err.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());

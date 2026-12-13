import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { requireFields } from '../utils/validate.js';

const toPublicUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
});

const signToken = (user) =>
  jwt.sign({ sub: String(user._id), role: user.role }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  });

export const register = asyncHandler(async (req, res) => {
  requireFields(req.body, ['name', 'email', 'password']);
  const name = req.body.name.trim();
  const email = req.body.email.trim().toLowerCase();
  const password = String(req.body.password);

  if (password.length < 6) {
    throw new AppError('Mật khẩu phải có ít nhất 6 ký tự', 400);
  }
  if (await User.exists({ email })) {
    throw new AppError('Email này đã được sử dụng', 409);
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, passwordHash, role: 'student' });

  res.status(201).json({ token: signToken(user), user: toPublicUser(user) });
});

export const login = asyncHandler(async (req, res) => {
  requireFields(req.body, ['email', 'password']);
  const email = req.body.email.trim().toLowerCase();

  const user = await User.findOne({ email }).select('+passwordHash');
  const valid = user && (await bcrypt.compare(String(req.body.password), user.passwordHash));
  if (!valid) {
    throw new AppError('Email hoặc mật khẩu không đúng', 401);
  }

  res.json({ token: signToken(user), user: toPublicUser(user) });
});

export const me = asyncHandler(async (req, res) => {
  res.json({ user: toPublicUser(req.user) });
});

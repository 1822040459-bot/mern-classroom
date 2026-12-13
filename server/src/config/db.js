import mongoose from 'mongoose';

export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('Thiếu biến môi trường MONGODB_URI (xem server/.env.example)');
  }
  await mongoose.connect(uri);
  console.log(`Đã kết nối MongoDB: ${mongoose.connection.host}`);
}

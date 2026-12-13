# Lớp học trực tuyến (MERN)

Ứng dụng lớp học trực tuyến gồm React + Vite (client) và Node.js + Express + MongoDB (server).

## 1. Cài đặt trên Windows

### Cài Node.js LTS
Tải và cài bản **LTS** tại https://nodejs.org. Kiểm tra trong PowerShell:

```powershell
node -v
npm -v
```

### Chọn MongoDB (một trong hai)
- **MongoDB Atlas (khuyến nghị)**: tạo cluster miễn phí tại https://www.mongodb.com/atlas, lấy chuỗi kết nối `mongodb+srv://...`.
- **MongoDB cục bộ**: cài MongoDB Community Server, chuỗi kết nối là `mongodb://127.0.0.1:27017/mern_classroom`.

## 2. Cấu hình server

```powershell
cd mern-classroom\server
copy .env.example .env
```

Mở file `server\.env` và điền:

- `MONGODB_URI`: chuỗi kết nối MongoDB ở bước trên.
- `JWT_SECRET`: một chuỗi bí mật dài (ít nhất 32 ký tự).

## 3. Cài thư viện và tạo dữ liệu mẫu

```powershell
cd mern-classroom\server
npm install
npm run seed

cd ..\client
npm install
```

## 4. Chạy ứng dụng

Mở hai cửa sổ PowerShell:

```powershell
# Cửa sổ 1: API
cd mern-classroom\server
npm run dev
```

```powershell
# Cửa sổ 2: giao diện
cd mern-classroom\client
npm run dev
```

- Giao diện: http://localhost:5173
- API: http://localhost:5000

## 5. Tài khoản demo

Mật khẩu của tất cả tài khoản: `123456`

| Vai trò | Email | Họ tên |
| --- | --- | --- |
| Quản trị viên | admin@local.test | Quản trị viên |
| Giảng viên | tran.sonhai@local.test | Trần Sơn Hải |
| Học viên | dong@local.test | Đông |
| Học viên | thang@local.test | Thắng |
| Học viên | khoa@local.test | Khoa |

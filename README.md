# Thanh Đức — Landing page

## Chạy local

Chỉ cần chạy frontend:

```bash
cd frontend
npm install
npm run dev
```

- Trang giới thiệu: http://localhost:3000
- Quản trị nội dung: http://localhost:3000/admin

Nội dung trang được đọc và cập nhật trực tiếp trong `frontend/data/content.json` qua API route nội bộ của Next.js. Thay đổi lưu trong file này khi chạy local.

Backend NestJS vẫn được giữ trong thư mục `backend` để kết nối sau. Bản lưu file cục bộ phù hợp khi phát triển local; khi deploy trên Vercel, cần chuyển lưu trữ sang backend hoặc cơ sở dữ liệu để dữ liệu cập nhật được giữ bền vững.

## Backend API (dùng sau)

| Method | Path                          | Mô tả                                                                                      |
| ------ | ----------------------------- | ------------------------------------------------------------------------------------------ |
| GET    | `/content`                    | Toàn bộ nội dung landing                                                                   |
| GET    | `/content/:section`           | Một section (`hero`, `about`, `services`, `reasons`, `team`, `partners`, `cta`, `contact`) |
| PUT    | `/content/:section`           | Sửa nội dung section                                                                       |
| POST   | `/content/:section/items`     | Thêm mục (services, reasons, team, partners)                                               |
| PUT    | `/content/:section/items/:id` | Sửa một mục                                                                                |
| DELETE | `/content/:section/items/:id` | Xóa một mục                                                                                |

Khi bật backend, dữ liệu backend lưu tại `backend/data/content.json`.
# thanh-duc-web

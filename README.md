# Thanh Đức — Landing page

## Chạy local

Cần 2 terminal:

```bash
# Backend — http://localhost:4000
cd backend
npm install
npm run start:dev
```

```bash
# Frontend — http://localhost:3000
cd frontend
npm install
npm run dev
```

- Trang giới thiệu: http://localhost:3000
- Quản trị nội dung: http://localhost:3000/admin

## API

| Method | Path                          | Mô tả                                                                                      |
| ------ | ----------------------------- | ------------------------------------------------------------------------------------------ |
| GET    | `/content`                    | Toàn bộ nội dung landing                                                                   |
| GET    | `/content/:section`           | Một section (`hero`, `about`, `services`, `reasons`, `team`, `partners`, `cta`, `contact`) |
| PUT    | `/content/:section`           | Sửa nội dung section                                                                       |
| POST   | `/content/:section/items`     | Thêm mục (services, reasons, team, partners)                                               |
| PUT    | `/content/:section/items/:id` | Sửa một mục                                                                                |
| DELETE | `/content/:section/items/:id` | Xóa một mục                                                                                |

Dữ liệu lưu tại `backend/data/content.json`.
# thanh-duc-web

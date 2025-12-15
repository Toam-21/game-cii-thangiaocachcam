# 🚀 Hướng dẫn cài đặt nhanh

## Bước 1: Cài đặt dependencies

```bash
npm install
```

## Bước 2: Chạy development server

```bash
npm run dev
```

Mở trình duyệt tại: http://localhost:3000

## Bước 3: (Tùy chọn) Thêm nhạc nền và âm thanh

### Thêm nhạc nền:
Tạo thư mục `public/music/` và thêm các file:
- `upbeat-1.mp3`
- `upbeat-2.mp3`
- `background-1.mp3`

### Thêm âm thanh hiệu ứng:
Tạo thư mục `public/sounds/` và thêm các file:
- `complete.mp3` - Khi hoàn thành từ
- `skip.mp3` - Khi bỏ qua từ

**Lưu ý**: Nếu không có file nhạc/âm thanh, game vẫn hoạt động bình thường (sẽ fail silently).

## Bước 4: Sử dụng

1. Click vào một bộ từ khóa để bắt đầu
2. Nhập tên đội
3. Chơi game!
4. Click "Vào Admin" để có thêm tính năng quản lý

## 🎯 Tính năng chính

- ✅ Chọn bộ từ khóa với trạng thái active/disabled
- ✅ Tự động disable bộ từ sau khi chơi
- ✅ Đếm ngược thời gian 90 giây
- ✅ Tính điểm và lưu lịch sử
- ✅ Reset bộ từ (admin)
- ✅ Chỉnh sửa điểm (admin)
- ✅ Xem lịch sử chơi

## 📝 Ghi chú

- Lịch sử được lưu trong memory (sẽ mất khi refresh)
- Để lưu vĩnh viễn, cần tích hợp database
- Có thể chỉnh sửa bộ từ khóa trong `data/wordSets.json`

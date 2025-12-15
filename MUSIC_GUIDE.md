# 🎵 Hướng dẫn thêm nhạc nền cho game

## 📊 Tình trạng hiện tại

✅ **Code đã sẵn sàng**: Component `MusicPlayer` đã được tích hợp và sẽ tự động phát nhạc khi bắt đầu game.

❌ **Chưa có file nhạc**: Hiện tại chỉ có placeholder paths, cần thêm file nhạc thực tế.

## 🎵 Nguồn nhạc miễn phí (Royalty-Free)

### 1. **Pixabay Music** (Khuyến nghị)
- Website: https://pixabay.com/music/
- ✅ Hoàn toàn miễn phí, không cần đăng ký
- ✅ Không cần ghi công
- ✅ Nhiều thể loại: upbeat, energetic, background
- ✅ Download trực tiếp MP3

**Gợi ý tìm kiếm:**
- "upbeat game music"
- "energetic background"
- "fun game soundtrack"
- "exciting music"

### 2. **Freesound.org**
- Website: https://freesound.org/
- ✅ Miễn phí, cần đăng ký (free)
- ✅ Nhiều hiệu ứng âm thanh và nhạc nền

### 3. **YouTube Audio Library**
- Website: https://www.youtube.com/audiolibrary
- ✅ Hoàn toàn miễn phí
- ✅ Có thể dùng cho mục đích thương mại
- ✅ Nhiều thể loại

### 4. **Incompetech** (Kevin MacLeod)
- Website: https://incompetech.com/music/royalty-free/
- ✅ Royalty-free music
- ✅ Nhiều thể loại phù hợp game

### 5. **Bensound**
- Website: https://www.bensound.com/
- ✅ Miễn phí với ghi công
- ✅ Nhiều nhạc nền chất lượng

## 📁 Cách thêm nhạc vào game

### Bước 1: Tải nhạc
1. Truy cập một trong các website trên
2. Tìm nhạc phù hợp (upbeat, energetic)
3. Download file MP3

### Bước 2: Thêm vào project
1. Tạo thư mục `public/music/` (nếu chưa có)
2. Copy file MP3 vào thư mục đó
3. Đặt tên file: `upbeat-1.mp3`, `upbeat-2.mp3`, etc.

### Bước 3: Cập nhật danh sách (nếu cần)
Mở `components/layout/MusicPlayer.tsx` và cập nhật:
```typescript
const localMusicList = [
  '/music/upbeat-1.mp3',
  '/music/upbeat-2.mp3',
  '/music/background-1.mp3',
  // Thêm file mới ở đây
];
```

## 🎮 Cách hoạt động

- ✅ Tự động phát nhạc khi bắt đầu game (`isPlaying = true`)
- ✅ Phát ngẫu nhiên một bài từ danh sách
- ✅ Lặp lại (loop) cho đến khi game kết thúc
- ✅ Tự động dừng khi game kết thúc
- ✅ Volume: 30% (có thể chỉnh trong code)

## 🔧 Tùy chỉnh

### Thay đổi volume:
```typescript
volume: 0.3, // Thay đổi từ 0.0 đến 1.0
```

### Thêm nhiều nhạc hơn:
Chỉ cần thêm file vào `public/music/` và cập nhật `musicList`.

### Tắt nhạc:
Xóa hoặc comment component `<MusicPlayer />` trong `app/page.tsx`.

## ⚠️ Lưu ý

- Nếu không có file nhạc, game vẫn hoạt động bình thường (fail silently)
- File nhạc nên < 5MB để tải nhanh
- Format MP3 được khuyến nghị (tương thích tốt nhất)
- Kiểm tra console để xem có lỗi load nhạc không

## 🎯 Gợi ý nhạc phù hợp

**Thể loại phù hợp:**
- Upbeat/Energetic
- Fun/Playful
- Background/Ambient
- Game music
- Electronic/EDM

**Tránh:**
- Nhạc có lời (distracting)
- Nhạc quá dài (> 3 phút)
- Nhạc quá lớn (> 5MB)


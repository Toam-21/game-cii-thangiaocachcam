# ⚙️ Hướng dẫn cài đặt và cấu hình

Tài liệu này hướng dẫn cách cấu hình các tính năng mới trong game Thần Giao Cách Cảm.

## 📋 Mục lục

1. [Cài đặt nhạc nền và nhạc khi chơi](#cài-đặt-nhạc)
2. [Hướng dẫn sử dụng](#hướng-dẫn-sử-dụng)
3. [Cài đặt âm thanh](#cài-đặt-âm-thanh)
4. [Cấu trúc file](#cấu-trúc-file)
5. [Tùy chỉnh nâng cao](#tùy-chỉnh-nâng-cao)

---

## 🎵 Cài đặt nhạc

### Nhạc nền (Background Music)

Nhạc nền được phát tự động khi người dùng không chơi game (ở màn hình chọn bộ từ).

#### Cách thêm nhạc nền:

1. **Tải file nhạc MP3** từ các nguồn miễn phí:
   - [Pixabay Music](https://pixabay.com/music/) - Khuyến nghị
   - [Freesound.org](https://freesound.org/)
   - [YouTube Audio Library](https://www.youtube.com/audiolibrary)
   - [Incompetech](https://incompetech.com/music/royalty-free/)

2. **Đặt file vào thư mục:**
   ```
   public/music/
   ```

3. **Cập nhật danh sách nhạc:**
   Mở file `components/layout/MusicPlayer.tsx` và thêm đường dẫn vào mảng `localMusicList`:

   ```typescript
   const localMusicList: string[] = [
     '/music/game-music-teste-1-204326.mp3',
     '/music/play-time-fun-upbeat-gaming-birthday-music-259703.mp3',
     '/music/retro-arcade-game-music-297305.mp3',
     '/music/your-new-background-music.mp3', // Thêm file mới ở đây
   ];
   ```

4. **Khởi động lại server:**
   ```bash
   npm run dev
   ```

### Nhạc khi chơi (Game Music)

Nhạc khi chơi được phát tự động khi người dùng đang chơi game (khi `isPlaying = true`).

#### Cách thêm nhạc khi chơi:

Sử dụng **cùng danh sách nhạc** như nhạc nền. Component `MusicPlayer` sẽ tự động chọn ngẫu nhiên một bài từ danh sách.

**Lưu ý:**
- Nhạc nền và nhạc khi chơi sử dụng cùng danh sách file
- Mỗi loại sẽ chọn ngẫu nhiên một bài khác nhau
- Volume mặc định: Nhạc nền (20%), Nhạc khi chơi (30%)

---

## 📖 Hướng dẫn sử dụng

### Button Hướng dẫn (📖)

**Vị trí:** Góc trên bên phải màn hình

**Chức năng:**
- Hiển thị modal hướng dẫn chi tiết về cách chơi game
- Bao gồm: Luật chơi, cách chơi, tính năng admin, mẹo chơi

**Cách sử dụng:**
1. Click button 📖 ở góc trên bên phải
2. Đọc hướng dẫn trong modal
3. Click "Đã hiểu" hoặc click ra ngoài để đóng

### Button Cài đặt (⚙️)

**Vị trí:** Góc trên bên phải màn hình (bên dưới button Hướng dẫn)

**Chức năng:**
- Bật/tắt nhạc nền background
- Bật/tắt nhạc khi chơi game

**Cách sử dụng:**
1. Click button ⚙️ ở góc trên bên phải
2. Sử dụng toggle switches để bật/tắt từng loại nhạc
3. Cài đặt được lưu tự động và áp dụng ngay lập tức
4. Click "Đóng" để đóng modal

**Lưu ý:**
- Cài đặt được lưu vào `localStorage` và sẽ được khôi phục khi reload trang
- Khi tắt nhạc nền, nhạc sẽ dừng ngay lập tức
- Khi tắt nhạc khi chơi, nhạc sẽ dừng khi game kết thúc

---

## 🔊 Cài đặt âm thanh

### Âm thanh hiệu ứng

Game sử dụng 2 file âm thanh hiệu ứng:

1. **`complete.mp3`** - Phát khi bấm nút "HOÀN THÀNH"
2. **`skip.mp3`** - Phát khi bấm nút "BỎ QUA"

#### Cách thêm âm thanh hiệu ứng:

1. **Tải file âm thanh** từ:
   - [Freesound.org](https://freesound.org/)
   - [Mixkit](https://mixkit.co/free-sound-effects/)
   - [Zapsplat](https://www.zapsplat.com/)

2. **Đặt file vào thư mục:**
   ```
   public/sounds/
   ```

3. **Đặt tên file:**
   - `complete.mp3` - Âm thanh hoàn thành
   - `skip.mp3` - Âm thanh bỏ qua

4. **Khởi động lại server**

**Lưu ý:**
- File nên ngắn (1-2 giây)
- Format MP3 được khuyến nghị
- Nếu thiếu file, game vẫn hoạt động bình thường (không có âm thanh)

---

## 📁 Cấu trúc file

### Cấu trúc thư mục Public

```
public/
├── grid.svg                    # ✅ Pattern lưới trang trí (đã có sẵn)
├── Logo.png                    # Logo game
├── music/                      # Nhạc nền và nhạc khi chơi
│   ├── game-music-teste-1-204326.mp3
│   ├── play-time-fun-upbeat-gaming-birthday-music-259703.mp3
│   ├── retro-arcade-game-music-297305.mp3
│   └── [thêm file mới ở đây]
└── sounds/                     # Âm thanh hiệu ứng
    ├── complete.mp3            # ⚠️ CẦN THÊM
    └── skip.mp3                # ⚠️ CẦN THÊM
```

### Cấu trúc Components mới

```
components/
└── layout/
    ├── Background.tsx          # Background với grid pattern
    ├── MusicPlayer.tsx         # ✅ Đã cập nhật: Hỗ trợ nhạc nền và nhạc khi chơi
    ├── GuideModal.tsx          # ✅ MỚI: Modal hướng dẫn sử dụng
    └── SettingsModal.tsx       # ✅ MỚI: Modal cài đặt nhạc
```

### Cấu trúc Store

```
store/
└── useGameStore.ts             # ✅ Đã cập nhật: Thêm settings state
    ├── backgroundMusicEnabled  # Trạng thái nhạc nền
    ├── gameMusicEnabled        # Trạng thái nhạc khi chơi
    ├── setBackgroundMusicEnabled()  # Action bật/tắt nhạc nền
    └── setGameMusicEnabled()       # Action bật/tắt nhạc khi chơi
```

---

## 🎛️ Tùy chỉnh nâng cao

### Thay đổi Volume

Mở file `components/layout/MusicPlayer.tsx` và chỉnh sửa:

```typescript
// Nhạc nền (dòng 82)
tryPlayMusic(musicPath, [], backgroundMusicRef, setCurrentBackgroundMusic, 0.2);
//                                                                          ^^^^
//                                                                      Volume (0.0 - 1.0)

// Nhạc khi chơi (dòng 103)
tryPlayMusic(musicPath, [], gameMusicRef, setCurrentGameMusic, 0.3);
//                                                                  ^^^^
//                                                              Volume (0.0 - 1.0)
```

### Thêm nhạc từ URL online

Mở file `components/layout/MusicPlayer.tsx` và thêm vào mảng `onlineMusicList`:

```typescript
const onlineMusicList: string[] = [
  'https://example.com/music1.mp3',
  'https://example.com/music2.mp3',
];
```

**Lưu ý:** Nhạc online yêu cầu kết nối internet và có thể bị chặn bởi CORS.

### Tùy chỉnh nội dung hướng dẫn

Mở file `components/layout/GuideModal.tsx` và chỉnh sửa nội dung trong các section:

```typescript
<section>
  <h3 className="text-2xl font-bold mb-3 text-yellow-400">🎮 Cách chơi</h3>
  {/* Chỉnh sửa nội dung ở đây */}
</section>
```

### Tùy chỉnh giao diện Settings

Mở file `components/layout/SettingsModal.tsx` để:
- Thay đổi màu sắc toggle switches
- Thêm các cài đặt mới
- Thay đổi layout

---

## 🔧 Cấu hình localStorage

Các cài đặt được lưu tự động vào `localStorage` với các key:

- `telepathy-bg-music` - Trạng thái nhạc nền (`true`/`false`)
- `telepathy-game-music` - Trạng thái nhạc khi chơi (`true`/`false`)

### Xóa cài đặt thủ công

Mở Developer Console (F12) và chạy:

```javascript
// Xóa cài đặt nhạc nền
localStorage.removeItem('telepathy-bg-music');

// Xóa cài đặt nhạc khi chơi
localStorage.removeItem('telepathy-game-music');

// Xóa tất cả cài đặt
localStorage.removeItem('telepathy-bg-music');
localStorage.removeItem('telepathy-game-music');
```

Sau đó reload trang để áp dụng cài đặt mặc định (bật cả hai).

---

## ✅ Checklist cài đặt

- [ ] Thêm file nhạc vào `public/music/`
- [ ] Cập nhật danh sách nhạc trong `MusicPlayer.tsx`
- [ ] Thêm file `complete.mp3` vào `public/sounds/`
- [ ] Thêm file `skip.mp3` vào `public/sounds/`
- [ ] Kiểm tra button Hướng dẫn (📖) hoạt động
- [ ] Kiểm tra button Cài đặt (⚙️) hoạt động
- [ ] Test bật/tắt nhạc nền
- [ ] Test bật/tắt nhạc khi chơi
- [ ] Kiểm tra cài đặt được lưu sau khi reload trang

---

## 🐛 Xử lý lỗi

### Nhạc không phát

1. **Kiểm tra file có tồn tại:**
   - Xem console (F12) để kiểm tra lỗi 404
   - Đảm bảo file nằm đúng thư mục `public/music/`

2. **Kiểm tra format file:**
   - File phải là MP3
   - Kiểm tra file có bị hỏng không

3. **Kiểm tra cài đặt:**
   - Mở Settings (⚙️) và đảm bảo toggle đang bật
   - Kiểm tra localStorage có lưu đúng không

### Cài đặt không lưu

1. **Kiểm tra localStorage:**
   - Mở Developer Console (F12)
   - Chạy: `localStorage.getItem('telepathy-bg-music')`
   - Nếu trả về `null`, có thể localStorage bị tắt

2. **Kiểm tra browser:**
   - Một số browser có thể chặn localStorage
   - Thử dùng browser khác

### Modal không hiển thị

1. **Kiểm tra z-index:**
   - Modal có `z-50`, đảm bảo không có element nào có z-index cao hơn

2. **Kiểm tra console:**
   - Xem có lỗi JavaScript không
   - Kiểm tra component có được import đúng không

---

## 📚 Tài liệu tham khảo

- [README.md](./README.md) - Tài liệu tổng quan về game
- [MUSIC_GUIDE.md](./MUSIC_GUIDE.md) - Hướng dẫn chi tiết về nhạc
- [Howler.js Documentation](https://howlerjs.com/) - Thư viện phát nhạc

---

## 💡 Tips

1. **Tối ưu file nhạc:**
   - Nén file MP3 để giảm kích thước (< 5MB)
   - Sử dụng bitrate 128kbps cho nhạc nền
   - Sử dụng bitrate 192kbps cho nhạc khi chơi

2. **Chọn nhạc phù hợp:**
   - Nhạc nền: Nhẹ nhàng, không gây mất tập trung
   - Nhạc khi chơi: Upbeat, tạo không khí vui vẻ

3. **Test trên nhiều browser:**
   - Chrome, Firefox, Edge, Safari
   - Đảm bảo tương thích tốt

---

**Cập nhật lần cuối:** 2025-01-10


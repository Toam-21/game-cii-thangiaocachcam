# 🎮 Thần Giao Cách Cảm - Game

Trò chơi thần giao cách cảm với luồng chơi mới và tính năng quản lý bộ từ khóa.

## 🚀 Tính năng

### Luồng trò chơi
1. **Màn hình chọn bộ từ khóa**: Hiển thị danh sách các bộ từ với trạng thái active/disabled
2. **Popup xác nhận**: Nhập tên đội chơi
3. **Màn hình chơi game**: 
   - Hiển thị từ khóa (chỉ admin thấy)
   - Đồng hồ đếm ngược 1:30 phút
   - Nút HOÀN THÀNH và BỎ QUA
   - Hiển thị tiến độ [số từ]/10
4. **Kết thúc game**: Tự động disable bộ từ vừa chơi, hiển thị kết quả
5. **Quản lý admin**: Reset bộ từ, chỉnh sửa điểm, xem lịch sử

### Tính năng cốt lõi
- ✅ Quản lý bộ từ khóa với trạng thái active/disabled
- ✅ Tự động disable bộ từ sau khi chơi
- ✅ Đếm ngược thời gian 90 giây
- ✅ Tính điểm và lưu lịch sử
- ✅ Phát nhạc ngẫu nhiên khi chơi
- ✅ Animation mượt mà với Framer Motion
- ✅ Giao diện đẹp với Tailwind CSS

## 📦 Cài đặt

### Cài đặt thủ công

```bash
# Cài đặt dependencies
npm install

# Chạy development server
npm run dev

# Build cho production
npm run build

# Chạy production server
npm start
```

Mở [http://localhost:3000](http://localhost:3000) để xem ứng dụng.

### Cài đặt bằng Docker

#### Build và chạy với Docker Compose (Production)

```bash
# Build và chạy container
docker-compose -f docker-compose.prod.yml up -d --build

# Xem logs
docker-compose -f docker-compose.prod.yml logs -f

# Dừng container
docker-compose -f docker-compose.prod.yml down
```

#### Build và chạy với Docker Compose (Development)

```bash
# Build và chạy container
docker-compose up -d --build

# Xem logs
docker-compose logs -f

# Dừng container
docker-compose down
```

#### Build và chạy với Docker trực tiếp

```bash
# Build image
docker build -t telepathy-game .

# Chạy container
docker run -d -p 8080:3000 --name telepathy-game telepathy-game

# Xem logs
docker logs -f telepathy-game

# Dừng container
docker stop telepathy-game
docker rm telepathy-game
```

Ứng dụng sẽ chạy tại [http://localhost:8080](http://localhost:8080)

## 🎯 Cấu trúc dự án

```
Game/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main page
│   └── globals.css         # Global styles
├── components/
│   ├── admin/
│   │   ├── ResetButton.tsx # Nút reset bộ từ
│   │   └── ScoreEditor.tsx # Chỉnh sửa điểm
│   ├── game/
│   │   ├── WordSetSelector.tsx  # Chọn bộ từ
│   │   ├── TeamInputModal.tsx   # Popup nhập tên đội
│   │   ├── GameBoard.tsx        # Màn hình chơi
│   │   ├── Timer.tsx            # Đồng hồ đếm ngược
│   │   ├── WordDisplay.tsx      # Hiển thị từ khóa
│   │   ├── ControlButtons.tsx   # Nút điều khiển (phát âm thanh)
│   │   └── EndGameModal.tsx     # Modal kết thúc
│   ├── history/
│   │   └── GameHistory.tsx      # Lịch sử chơi
│   └── layout/
│       ├── Background.tsx       # Background động (sử dụng grid.svg)
│       └── MusicPlayer.tsx      # Phát nhạc
├── data/
│   └── wordSets.json       # Mock data bộ từ khóa
├── public/
│   ├── grid.svg            # ✅ Pattern lưới trang trí
│   ├── Logo.png            # Logo game
│   ├── music/              # Nhạc nền
│   └── sounds/             # ⚠️ Cần thêm: Âm thanh hiệu ứng
├── store/
│   └── useGameStore.ts     # Zustand store
└── types/
    └── game.ts             # TypeScript types
```

## 🎨 Cấu hình

> 📖 **Xem hướng dẫn chi tiết:** [SETTINGS_GUIDE.md](./SETTINGS_GUIDE.md) - Hướng dẫn đầy đủ về cài đặt nhạc, âm thanh và các tính năng mới

### Cấu trúc thư mục Public

```
public/
├── grid.svg              # Pattern lưới trang trí cho background (đã có sẵn)
├── Logo.png              # Logo của game
├── music/                # Nhạc nền khi chơi
│   ├── game-music-teste-1-204326.mp3
│   ├── play-time-fun-upbeat-gaming-birthday-music-259703.mp3
│   └── retro-arcade-game-music-297305.mp3
└── sounds/               # Âm thanh hiệu ứng
    ├── complete.mp3      # ⚠️ CẦN THÊM: Khi hoàn thành từ
    └── skip.mp3          # ⚠️ CẦN THÊM: Khi bỏ qua từ
```

### Giải thích các file

#### `grid.svg` - Pattern lưới trang trí
- **Mục đích**: Tạo hiệu ứng lưới mờ trên nền gradient để tăng tính thẩm mỹ
- **Vị trí sử dụng**: `components/layout/Background.tsx` (dòng 24)
- **Cách hoạt động**: File SVG pattern được lặp lại toàn màn hình với độ mờ 10% (`opacity-10`)
- **Trạng thái**: ✅ Đã có sẵn, không cần thêm

#### Nhạc nền (`public/music/`)
Thêm file nhạc vào thư mục `public/music/` để phát ngẫu nhiên khi chơi game:
- File hiện có:
  - `game-music-teste-1-204326.mp3`
  - `play-time-fun-upbeat-gaming-birthday-music-259703.mp3`
  - `retro-arcade-game-music-297305.mp3`
- Có thể thêm nhiều file MP3 khác, component `MusicPlayer.tsx` sẽ tự động phát ngẫu nhiên

#### Âm thanh hiệu ứng (`public/sounds/`)
⚠️ **CẦN THÊM**: Thêm 2 file âm thanh sau vào thư mục `public/sounds/`:
- `complete.mp3` - Phát khi bấm nút "HOÀN THÀNH" (đoán đúng từ)
- `skip.mp3` - Phát khi bấm nút "BỎ QUA" (chuyển từ tiếp theo)

**Lưu ý**: 
- Code đã xử lý trường hợp thiếu file (không crash), nhưng để loại bỏ lỗi 404, cần thêm các file này
- Có thể tải miễn phí từ: [freesound.org](https://freesound.org/), [mixkit.co](https://mixkit.co/free-sound-effects/), [zapsplat.com](https://www.zapsplat.com/)
- File nên ngắn (1-2 giây) và có âm lượng phù hợp

### Chỉnh sửa bộ từ khóa
Chỉnh sửa file `data/wordSets.json` để thêm/sửa/xóa bộ từ khóa.

## 🎮 Cách chơi

1. **Chọn bộ từ khóa**: Click vào một bộ từ khóa đang active
2. **Nhập tên đội**: Nhập tên đội chơi trong popup
3. **Chơi game**:
   - Admin xem từ khóa và hướng dẫn đội đoán
   - Bấm "HOÀN THÀNH" khi đoán đúng (+1 điểm)
   - Bấm "BỎ QUA" để chuyển từ tiếp theo
   - Hoàn thành 10 từ hoặc hết thời gian để kết thúc
4. **Xem kết quả**: Sau khi kết thúc, xem điểm số và thời gian
5. **Chơi lại**: Chọn bộ từ khóa khác để chơi tiếp

## 🔐 Tính năng Admin

- **Vào Admin**: Click nút "Vào Admin" ở màn hình chọn bộ từ
- **Reset bộ từ**: Click "RESET TẤT CẢ BỘ TỪ" để kích hoạt lại tất cả
- **Chỉnh sửa điểm**: Mở lịch sử và click "Sửa" để chỉnh điểm
- **Xem lịch sử**: Click nút "Lịch sử" để xem tất cả lần chơi

## 🛠️ Công nghệ sử dụng

- **Next.js 14**: Framework React
- **TypeScript**: Type safety
- **Tailwind CSS**: Styling
- **Zustand**: State management
- **Framer Motion**: Animations
- **Howler.js**: Audio playback

## 📝 Ghi chú

- Bộ từ khóa tự động bị disable sau khi chơi xong
- Lịch sử chơi được lưu trong memory (sẽ mất khi refresh trang)
- Để lưu trữ vĩnh viễn, cần tích hợp database (Firebase, Supabase, etc.)
- File `grid.svg` tạo hiệu ứng lưới trang trí trên background gradient (không phải background chính)
- Các file âm thanh (`complete.mp3`, `skip.mp3`) là tùy chọn - game vẫn chạy bình thường nếu thiếu, nhưng sẽ có lỗi 404 trong console

## 🎯 Phát triển tiếp

- [ ] Tích hợp database để lưu lịch sử
- [ ] Thêm nhiều bộ từ khóa hơn
- [ ] Thêm chế độ nhiều đội chơi
- [ ] Thêm bảng xếp hạng
- [ ] Tối ưu responsive cho mobile

## 📄 License

MIT
#   g a m e - c i i - t h a n g i a o c a c h c a m 
 

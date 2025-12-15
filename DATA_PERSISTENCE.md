# 📊 Bảo vệ Dữ liệu Game - Data Persistence

## 🔍 Tình trạng hiện tại

### ✅ Đã được bảo vệ

Game hiện đã được tích hợp **localStorage persistence** để đảm bảo dữ liệu không bị mất khi:

- ✅ **Refresh trang** (F5)
- ✅ **Đóng tab và mở lại**
- ✅ **Mất kết nối mạng tạm thời**
- ✅ **Windows lag/freeze**
- ✅ **Trình duyệt crash nhẹ**

### 📦 Dữ liệu được lưu tự động

1. **Game State** (Trạng thái game đang chơi):
   - Đội chơi, bộ từ khóa
   - Từ hiện tại, điểm số
   - Thời gian còn lại
   - Các từ đã bỏ qua
   - Trạng thái vòng 2 (replay)

2. **Game History** (Lịch sử chơi):
   - Tất cả kết quả đã hoàn thành
   - Điểm số, thời gian
   - Không bị mất khi refresh

3. **Word Sets State** (Trạng thái bộ từ):
   - Active/Disabled status
   - Thời gian chơi gần nhất
   - Được lưu và khôi phục

## 🔄 Cơ chế Auto-Save

### Tự động lưu khi:
- ✅ Bắt đầu game
- ✅ Hoàn thành từ (completeWord)
- ✅ Bỏ qua từ (skipWord)
- ✅ Kết thúc game (endGame)
- ✅ Reset bộ từ
- ✅ Cập nhật điểm
- ✅ Mỗi 5 giây trong khi chơi (timer tick)

### Khôi phục tự động:
- ✅ Khi mở lại trang, tự động phát hiện game đang chơi dở
- ✅ Hiển thị popup cho phép tiếp tục hoặc bỏ qua
- ✅ Tính lại thời gian còn lại dựa trên thời gian đã trôi qua

## ⚠️ Giới hạn

### ❌ Không được bảo vệ khi:
- **Xóa dữ liệu trình duyệt** (Clear browsing data)
- **Chế độ ẩn danh** (Incognito/Private mode) - một số trình duyệt xóa localStorage khi đóng
- **Hết dung lượng localStorage** (thường là 5-10MB)
- **Trình duyệt crash hoàn toàn** (nhưng vẫn có thể khôi phục nếu localStorage còn)

### ⏰ Thời gian lưu trữ:
- Dữ liệu game đang chơi: **Tự động xóa sau 24 giờ** (tránh dữ liệu cũ)
- Lịch sử chơi: **Lưu vĩnh viễn** (cho đến khi xóa dữ liệu trình duyệt)

## 🛡️ Tính ổn định

### Error Handling:
- ✅ Tất cả thao tác localStorage đều có try-catch
- ✅ Lỗi không làm crash game
- ✅ Fallback về memory state nếu localStorage không khả dụng

### Performance:
- ✅ Lưu bất đồng bộ (không block UI)
- ✅ Chỉ lưu khi có thay đổi quan trọng
- ✅ Debounce cho timer (mỗi 5 giây)

## 📍 Vị trí lưu trữ

### Browser LocalStorage:
```
Key: telepathy-game-state      → Trạng thái game đang chơi
Key: telepathy-game-history    → Lịch sử chơi
Key: telepathy-word-sets       → Trạng thái bộ từ khóa
```

### Kiểm tra dữ liệu:
Mở **Developer Tools** (F12) → **Application** → **Local Storage** → Xem các key trên

## 🔧 Cấu hình

File: `store/persistStorage.ts`

- Thay đổi thời gian lưu trữ (mặc định 24 giờ)
- Thay đổi tên key storage
- Thêm/bớt dữ liệu được lưu

## 💡 Khuyến nghị

### Cho người chơi:
1. ✅ **Không xóa dữ liệu trình duyệt** khi đang chơi
2. ✅ **Không dùng chế độ ẩn danh** để chơi game
3. ✅ **Refresh trang** nếu game bị lag (dữ liệu sẽ được khôi phục)

### Cho developer:
1. ✅ Có thể thêm **IndexedDB** cho dữ liệu lớn hơn
2. ✅ Có thể thêm **Server sync** cho backup online
3. ✅ Có thể thêm **Export/Import** để backup thủ công

## 🚀 Nâng cấp tương lai

- [ ] IndexedDB cho dữ liệu lớn hơn
- [ ] Server sync (Firebase/Supabase)
- [ ] Export/Import JSON
- [ ] Cloud backup tự động
- [ ] Multi-device sync


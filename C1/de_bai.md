## C1. Việc đến hạn hôm nay

- Mức AI: AI-0 (tự đọc diff, tự sửa; không nhờ AI)
- Mức: Cơ bản (bắt buộc khi được giao)
- Kiến thức: đọc diff, định nghĩa và bảng trường hợp, ngày theo giờ máy (Lesson 01, 03)

**Bối cảnh.** Chị Linh muốn màn hình buổi sáng có mục "Hôm nay cần xong". Định nghĩa: **việc đến hạn hôm nay là việc chưa xong và có hạn đúng bằng ngày hôm nay theo giờ máy**. Nam giao cho agent, nhận diff dưới đây, bấm thử lúc 09:00 ngày 07/12 thấy có T2 rồi gửi. Hôm sau, lúc 06:30, mục này hiện sai việc.

```diff
+function dueToday(tasks, now) {
+  const today = now.toISOString().slice(0, 10);
+  return tasks.filter(t => t.due === today);
+}
```

**Yêu cầu.** Sửa hàm `dueToday` trong `starter/script.js` cho đúng định nghĩa, ở mọi múi giờ. Không sửa phần mã nền. Trong `tra_loi.md`, chỉ ra từng dòng sai của diff và hậu quả (1-2 câu mỗi dòng).

**Đầu vào.** `starter/script.js`: danh sách T1-T8 và hàm `todayLocal` trong mã nền, bản agent đã áp dụng.

**Đầu ra.** `script.js` đã sửa, `tra_loi.md`. Ví dụ:

| Thời điểm (giờ máy) | Mong đợi |
|---|---|
| 09:00 ngày 07/12 | T2 |
| 06:30 ngày 08/12 | T4, T6 |

**Tự kiểm.** Trong thư mục `C1`, chạy `node kiem_tra.js`.

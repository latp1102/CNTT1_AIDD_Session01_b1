# C1. Việc đến hạn hôm nay

## Từng dòng của diff agent

```diff
+function dueToday(tasks, now) {
+  const today = now.toISOString().slice(0, 10);
+  return tasks.filter(t => t.due === today);
+}
```

- `function dueToday(tasks, now) {` — **Không sai**: nhận đúng danh sách việc và thời điểm hiện tại.
- `const today = now.toISOString().slice(0, 10);` — **Sai**: `toISOString` lấy ngày theo giờ UTC, không theo giờ máy, nên trước 07:00 giờ Việt Nam nó vẫn là ngày hôm trước; ví dụ 06:30 ngày 08/12 (giờ máy) thì UTC còn 23:30 ngày 07/12 nên `today` ra `2026-12-07`, lọc nhầm sang việc của hôm trước.
- `return tasks.filter(t => t.due === today);` — **Sai**: thiếu điều kiện `!t.done` nên lấy cả việc đã xong; ngay lúc 09:00 ngày 07/12 nó đã trả thêm T5 (đã xong, hạn 07/12) chứ không chỉ T2.
- `}` — **Không sai**: chỉ đóng hàm.

Vì sao lúc 09:00 ngày 07/12 trông đúng: giờ Việt Nam là UTC+7, 09:00 sáng thì UTC mới 02:00 cùng ngày nên ngày UTC trùng ngày máy, T2 lại chưa xong, nên Nam chỉ thấy có T2 mà không để ý T5 bị lẫn vào. Đến 06:30 hôm sau, ngày UTC còn là hôm trước nên mục "Hôm nay cần xong" hiện sai việc.

## Hàm đã sửa

```js
function dueToday(tasks, now) {
  const today = todayLocal(now);
  return tasks.filter(t => !t.done && t.due === today);
}
```

- Dùng `todayLocal(now)` của mã nền để lấy ngày theo giờ máy, hết lỗi UTC.
- Thêm `!t.done` để chỉ lấy việc chưa xong.
- `filter` trả mảng mới và không đổi `tasks`.

## Bảng trường hợp

| Thời điểm (giờ máy) | Mong đợi |
|---|---|
| 09:00 ngày 07/12 | T2 |
| 06:30 ngày 08/12 | T4, T6 |
| 23:30 ngày 06/12 | T1 |
| 00:00 ngày 01/01/2027 | T7 |

Tự kiểm bằng `node kiem_tra.js`: 10/10 mục đạt (thử ở cả giờ Việt Nam, UTC và New York).

// ===== Mã nền (có sẵn, KHÔNG sửa) =====
// Danh sách việc của nhóm chị Linh, dùng chung cho các bài tập Session 01.
const tasks = [
  { id: 'T1', title: 'Gửi báo cáo tuần', due: '2026-12-06', done: false },
  { id: 'T2', title: 'Họp nhóm', due: '2026-12-07', done: false },
  { id: 'T3', title: 'Duyệt giao diện', due: '2026-12-06', done: true },
  { id: 'T4', title: 'Chốt danh sách khách mời', due: '2026-12-08', done: false },
  { id: 'T5', title: 'Đặt phòng họp', due: '2026-12-07', done: true },
  { id: 'T6', title: 'Gửi biên bản họp', due: '2026-12-08', done: false },
  { id: 'T7', title: 'Tổng kết năm', due: '2027-01-01', done: false },
  { id: 'T8', title: 'Viết tài liệu hướng dẫn', due: null, done: false },
];

// Ngày hôm nay theo giờ của máy, dạng 'YYYY-MM-DD' (bản đúng chốt ở Lesson 01).
function todayLocal(now) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// Việc quá hạn: chưa xong và có hạn trước hôm nay.
function overdue(tasks, now) {
  const today = todayLocal(now);
  return tasks.filter(t => !t.done && t.due < today);
}
// ===== HẾT MÃ NỀN =====

// ===== BÀI LÀM: C1. Việc đến hạn hôm nay =====
// Bản agent đề xuất, đã áp dụng vào tệp. Đọc diff trong đề rồi sửa hàm theo định nghĩa.
//
// dueToday(tasks, now)
//   Đầu vào: tasks - mảng việc { id, title, due ('YYYY-MM-DD' hoặc null), done };
//            now   - thời điểm hiện tại (Date).
//   Đầu ra:  mảng các việc đến hạn hôm nay, giữ thứ tự như trong tasks; không đổi tasks.
function dueToday(tasks, now) {
  const today = todayLocal(now);
  return tasks.filter(t => !t.done && t.due === today);
}

module.exports = { tasks, todayLocal, overdue, dueToday };

if (require.main === module) {
  const now = new Date(2026, 11, 7, 9, 0);
  console.log('09:00 ngày 07/12:', dueToday(tasks, now).map(t => t.id).join(','));
}

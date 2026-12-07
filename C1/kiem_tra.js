// Bài C1 - tự kiểm.  Chạy trong thư mục C1:  node kiem_tra.js
// Kiểm tệp khác:  node kiem_tra.js duong/dan/script.js
'use strict';
const path = require('path');
let K;
try { K = require(path.join(__dirname, '..', 'cong_cu', 'kiem.js')); } catch (e) {
  console.log('Không thấy cong_cu/kiem.js. Giữ nguyên thư mục cong_cu nằm cạnh thư mục bài tập.'); process.exit(2);
}

const tep = K.tepBaiLam(__dirname, path.join('starter', 'script.js'));
const nguon = K.docTep(tep);
const k = K.taoBaiKiem('C1', 'Việc đến hạn hôm nay - kiểm ' + path.relative(process.cwd(), tep));
K.kiemMaNen(k, nguon);
const { mod, loi } = K.napModule(tep);
if (!k.muc('Tệp chạy được và xuất hàm dueToday', mod && typeof mod.dueToday === 'function',
  loi ? K.tenLoi(loi) : 'module.exports chưa có dueToday.')) { k.ketLuan(); return; }

const tasks = require(path.join(__dirname, '..', 'cong_cu', 'du_lieu.js')).tasks;
K.kiemTheoLuc(k, tep, 'dueToday', tasks, [
  { moc: [2026, 12, 7, 9, 0], mong: 'T2' },
  { moc: [2026, 12, 8, 6, 30], mong: 'T4,T6', ghiChu: 'sáng sớm' },
  { moc: [2026, 12, 6, 23, 30], mong: 'T1', ghiChu: 'tối muộn' },
  { moc: [2027, 1, 1, 0, 0], mong: 'T7', ghiChu: 'nửa đêm giao thừa' },
]);

const goc = K.sao(tasks);
const r = K.goi(mod.dueToday, tasks, new Date(2026, 11, 7, 9, 0));
k.muc('Trả về mảng các việc (đối tượng việc, không phải chuỗi mã)',
  !r.loi && Array.isArray(r.kq) && r.kq.every(t => t && typeof t === 'object' && t.id),
  r.loi ? K.tenLoi(r.loi) : 'Kết quả: ' + JSON.stringify(r.kq));
k.muc('Không đổi danh sách đầu vào', JSON.stringify(tasks) === JSON.stringify(goc), 'Danh sách tasks đã khác sau khi gọi hàm.');
const rong = K.goi(mod.dueToday, [], new Date(2026, 11, 7, 9, 0));
k.muc('Danh sách rỗng: trả mảng rỗng, không lỗi', !rong.loi && Array.isArray(rong.kq) && rong.kq.length === 0,
  rong.loi ? K.tenLoi(rong.loi) : 'Kết quả: ' + JSON.stringify(rong.kq));
K.kiemKhongDungUTC(k, nguon);
k.ketLuan();

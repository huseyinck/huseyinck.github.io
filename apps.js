/*
  DANH SÁCH APP — muốn thêm app mới, chỉ cần thêm một khối { ... } vào mảng dưới đây.

  name   : tên app
  url    : đường dẫn tới app (app trên GitHub Pages của bạn: '/ten-repo/')
  icon   : đường dẫn icon (svg/png). Bỏ trống thì hiện emoji
  emoji  : dùng khi không có icon
  color  : màu chủ đạo của app (viền, nút)
  desc   : mô tả ngắn 1–2 câu
  tags   : vài từ khóa
  repo   : tên repo trên GitHub (để hiện link mã nguồn), có thể bỏ trống
  isNew  : true để gắn nhãn "Mới"
*/
const APPS = [
  {
    name: 'PlanWise',
    url: '/planwise/',
    icon: '/planwise/icons/icon.svg',
    color: '#4f46e5',
    desc: 'Lập kế hoạch theo ngày, lịch tháng, quản lý công việc và chi tiêu cá nhân. Chia tiền nhóm tự động: ai nợ ai, trả thế nào cho nhanh.',
    tags: ['Công việc', 'Lịch', 'Chi tiêu'],
    repo: 'planwise',
    isNew: true,
  },
  {
    name: 'Học Piano',
    url: '/piano/',
    icon: 'icons/piano.svg',
    color: '#ea580c',
    desc: 'Luyện đọc nốt khóa Sol, khóa Fa, hợp âm, luyện nghe, luyện ngón và 17 bài hát có chấm sao. Chơi bằng phím trên màn hình, bàn phím máy tính hoặc đàn MIDI.',
    tags: ['Học tập', 'Âm nhạc', 'MIDI'],
    repo: 'piano',
  },
  {
    name: 'Sketchpad',
    url: '/sketchpad/',
    icon: '/sketchpad/icon.svg',
    color: '#2563eb',
    desc: 'Bảng vẽ nhiều trang: bút, dạ quang, hình khối, mũi tên, chữ. Dán ảnh và vẽ đè lên, tự lưu, xuất PNG.',
    tags: ['Sáng tạo', 'Vẽ', 'Ghi chú'],
    repo: 'sketchpad',
  },
];

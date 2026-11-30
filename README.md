# ThanhNhon Apps

Trang chủ tập hợp các ứng dụng web của ThanhNhon: **https://thanhnhon2002.github.io/**

| App | Link |
|---|---|
| PlanWise: kế hoạch & chi tiêu | https://thanhnhon2002.github.io/planwise/ |
| Học Piano | https://thanhnhon2002.github.io/piano/ |
| Sketchpad | https://thanhnhon2002.github.io/sketchpad/ |

## Thêm app mới

1. Đưa app lên GitHub Pages trong một repo riêng. Ví dụ repo `my-app` sẽ chạy ở `https://thanhnhon2002.github.io/my-app/`.
2. Mở file [`apps.js`](apps.js) và thêm một khối vào mảng `APPS`:

```js
{
  name: 'Tên app',
  url: '/my-app/',
  icon: '/my-app/icon.svg',   // hoặc bỏ trống và dùng emoji: '🧮'
  color: '#16a34a',
  desc: 'Mô tả ngắn 1–2 câu.',
  tags: ['Tiện ích'],
  repo: 'my-app',
  isNew: true,
},
```

3. Commit và push. Khoảng 1 phút sau trang chủ sẽ có app mới.

Thứ tự trên trang giống thứ tự trong mảng: app nào đặt trên cùng sẽ hiện đầu tiên.

## Cấu trúc

- `index.html`: giao diện trang chủ (tự đổi sáng/tối theo máy).
- `apps.js`: danh sách app.
- `icons/`: logo thương hiệu và icon cho những app chưa có icon riêng.
- `manifest.webmanifest`: cho phép cài trang chủ lên màn hình điện thoại.

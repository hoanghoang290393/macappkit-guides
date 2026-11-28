# KIỂM CHỨNG: MacAppKit Guides
Loại: web
Gói: docs

## Chức năng
- CN1 (chính): trang hướng dẫn game → nút App Store tới đúng trang game
- CN2: trang hướng dẫn công cụ → nút tới đúng trang Chrome Web Store / site sản phẩm
- CN3: trang chủ liệt kê mọi hướng dẫn theo nhóm

## Bảng
| Mã | Chức năng | Nơi thử | Cách thử → thấy gì ở đích | Kết quả | Bằng chứng | Ghi chú |
|---|---|---|---|---|---|---|
| D01 | CN1 | https://hoanghoang290393.github.io/macappkit-guides/cat-tower-defense-games-iphone/ (Chrome 1280) | bấm nút App Store → apps.apple.com hiện "Siege of Paws" | đạt | kiem/bang-chung/D01-v2.png | |
| D02 | CN1 | https://hoanghoang290393.github.io/macappkit-guides/best-offline-snake-games-iphone/ (Chrome điện thoại 390, giả lập cảm ứng) | bấm nút App Store → apps.apple.com hiện "Glintail" | đạt | kiem/bang-chung/D02-v2.png | |
| D03 | CN1 | https://hoanghoang290393.github.io/macappkit-guides/copyhop-tips-hard-sections/ (Chrome 1280) | bấm nút App Store → apps.apple.com hiện "Copyhop" | đạt | kiem/bang-chung/D03.png | |
| D04 | CN2 | https://hoanghoang290393.github.io/macappkit-guides/autofill-web-form-from-excel-csv/ (Chrome 1280) | bấm nút → chromewebstore.google.com hiện "Fillhand" | đạt | kiem/bang-chung/D04.png | |
| D05 | CN2 | https://hoanghoang290393.github.io/macappkit-guides/chrome-closed-all-my-tabs-get-them-back/ (WebKit iPhone 390) | bấm nút → trang Tabsentry hiện "Tabsentry" | đạt | kiem/bang-chung/D05.png | |
| D06 | CN3 | https://hoanghoang290393.github.io/macappkit-guides/ (Chrome 1280) | thấy 2 nhóm Games/Tools, đủ 13 thẻ hướng dẫn | đạt | kiem/bang-chung/D06-v2.png | |

## Kiểm máy
- KM01 bài thử | `npm test`
- KM02 liên kết không gãy | `node kiem/lien-ket.mjs`
- KM03 lề ≥ 16 px, chữ không cắt 320/390/768/1280, Sáng và Tối | `node kiem/giao-dien.mjs`
- KM04 tốc độ: trang chính ≤ 2,5 s | `node kiem/toc-do.mjs`

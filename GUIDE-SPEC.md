# Quy cách trang (cho AI viết trang)
- Mỗi trang: docs/<slug>/index.html (slug tiếng Anh, gạch ngang). Tiếng Anh tự nhiên, hữu ích thật, 700–1400 từ, không nhồi từ khoá.
- Khung bắt buộc (sao y phần header/footer):
  <!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>… (≤ 60 ký tự)</title><meta name="description" content="… (≤ 155 ký tự)"><link rel="canonical" href="https://guides.macappkit.com/<slug>/">
  <link rel="stylesheet" href="../style.css"><script type="application/ld+json">{Article, headline, datePublished "2026-11-28", author {"@type":"Organization","name":"MacAppKit"}}</script></head><body>
  <header class="top"><div class="wrap"><a class="brand" href="../">MacAppKit Guides</a><nav><a class="h" href="../#games">Games</a><a href="../#tools">Tools</a></nav></div></header>
  <main class="wrap"> … </main>
  <footer><div class="wrap">MacAppKit Guides · independent tips for small apps · <a href="https://macappkit.com/">macappkit.com</a></div></footer></body></html>
- Thẻ app: <div class="card app"><img src="<artworkUrl512 từ iTunes lookup hoặc icon CWS>" alt="" width="64" height="64"><div><b>Tên</b><span class="meta">mô tả 1 dòng</span><br><a class="cta" href="<link store thật>">Get it on the App Store</a></div></div>
- KHÔNG BỊA: mọi tính năng/giá/số lấy từ Docs/STORE.md của dự án hoặc trang store thật. Không có số đánh giá → không nói "được yêu thích", không review giả, không "#1". Nêu cả app khác (đối thủ) công bằng khi so sánh; app của mình ghi rõ "made by the MacAppKit team".
- Không dùng tên thương hiệu khác trong title trừ khi là so sánh trung thực ("X alternatives").
- Không JS ngoài, không ảnh hotlink trừ icon store (mzstatic.com / lh3.googleusercontent.com).
- ĐƯỜNG DẪN TƯƠNG ĐỐI (bắt buộc): trang ở docs/<slug>/ dùng "../style.css", "../", "../<slug-khác>/". Trang ngôn ngữ khác ở docs/<lang>/<slug>/ dùng "../../style.css", "../../" và <html lang="<lang>">, canonical https://guides.macappkit.com/<lang>/<slug>/.
- Bảng: bọc <div class="tbl"><table>…</table></div>. Mỗi trang PHẢI có ≥ 1 nút class="cta" tới store/site sản phẩm và câu ghi "MacAppKit team" (bài thử máy kiểm). Trang ngôn ngữ khác giữ nguyên cụm "MacAppKit team" trong câu ghi tiếng đó.
- Kiểm trước khi báo xong: cd /Users/hoangtrinh/Desktop/APP/SINHTON/guides && npm test (phải PASS mọi trang của bạn).

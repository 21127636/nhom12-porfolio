# Block 2 — Local Hosting & Public Hosting · Nhóm 12

**Thành viên:** Tăng Kim Lân — MSSV 21127636 (nhóm một thành viên)

Host static site của Block 1 ở hai môi trường:

1. **Local:** Caddy trên máy cá nhân, `http://localhost:8080`
2. **Public:** GitHub Pages, https://github.com/21127636/nhom12-porfolio/
## 1. Cấu trúc thư mục

```
Block2/
├── docs/            ← document root: website của Block 1 (index.html, styles.css, app.js)
├── Caddyfile        ← cấu hình web server local
├── evidence/        ← ảnh minh chứng
├── .gitignore       ← không đưa logs/ và caddy.exe lên GitHub
└── README.md
```

Thư mục `logs/` do Caddy tự tạo khi chạy.

## 2. Các quyết định

| Quyết định | Lựa chọn | Phương án khác | Lý do |
|---|---|---|---|
| Web server | Caddy | Nginx | Cấu hình ngắn, có bản `.exe` chạy ngay trên Windows; Nginx phổ biến hơn trong thực tế nhưng cấu hình dài hơn |
| Địa chỉ | `127.0.0.1:8080` | Cổng 80, hoặc mở cho cả mạng LAN | Cổng 80 thường bị chiếm hoặc cần quyền admin; chỉ bind 127.0.0.1 để máy khác không truy cập được |
| Document root | Thư mục riêng `docs/` | Đặt Caddyfile cùng thư mục với index.html | Nếu chung thư mục, ai cũng tải được `/Caddyfile` và `/logs/access.log` qua URL |
| Tên `docs/` | `docs/` | `site/`, `public/` | GitHub Pages chỉ cho chọn `/` hoặc `/docs`; nhờ vậy local và public dùng **chung một thư mục** |
| Public hosting | GitHub Pages | Vercel, Render, Railway | Site tĩnh không cần server chạy code; Render/Railway hợp với app có backend |
| Đường dẫn trong HTML | Tương đối (`styles.css`) | Tuyệt đối (`/styles.css`) | Trên GitHub Pages site nằm ở `/<repo>/`, đường dẫn tuyệt đối sẽ trỏ sai |

## 3. Chạy local (Windows)

**Cài một lần:** tải Caddy bản Windows amd64 tại https://caddyserver.com/download, đổi tên thành `caddy.exe` và đặt vào thư mục `Block2/`.

**Chạy:** mở PowerShell trong thư mục `Block2/`:

```powershell
.\caddy.exe run
```

Caddy tự đọc file `Caddyfile` trong thư mục hiện tại. Sau đó mở http://localhost:8080.

**Dừng:** nhấn `Ctrl + C` trong cửa sổ PowerShell.

> Không dùng Live Server của VS Code hay `npm run dev`: đề bài yêu cầu một web server thật, không phải development server.

### URL nào ánh xạ tới file nào

| URL | File trên máy | Kết quả |
|---|---|---|
| `http://localhost:8080/` | `docs/index.html` | 200, `text/html` |
| `http://localhost:8080/styles.css` | `docs/styles.css` | 200, `text/css` |
| `http://localhost:8080/app.js` | `docs/app.js` | 200, `text/javascript` |
| `http://localhost:8080/khong-co.png` | *(không tồn tại)* | 404 Not Found |
| `http://localhost:8080/Caddyfile` | *(nằm ngoài root)* | 404, không bị lộ cấu hình |

## 4. Đưa lên GitHub Pages

1. Tạo repo **Public** trên GitHub, ví dụ `group12-portfolio`.
2. Đưa toàn bộ thư mục `Block2/` lên repo (kéo thả trên web, hoặc dùng git):
   ```bash
   git init
   git add .
   git commit -m "Block 2: local and public hosting"
   git branch -M main
   git remote add origin https://github.com/<username>/group12-portfolio.git
   git push -u origin main
   ```
3. Vào **Settings → Pages → Build and deployment**: Source chọn **Deploy from a branch**, Branch chọn **main**, thư mục **/docs**, rồi bấm **Save**.
4. Đợi 1–2 phút rồi mở `https://<username>.github.io/group12-portfolio/`.

Chỉ thư mục `docs/` được công khai; `Caddyfile` và `README.md` vẫn nằm trong repo nhưng không thuộc website.

## 5. Minh chứng (lưu trong `evidence/`)

**Local (Caddy, http://localhost:8080)**
- [x] `local_site.png`: trang mở ở `http://localhost:8080`
- [x] `local_network.png`: Network (Disable cache, Ctrl + Shift + R): document, CSS, JS đều 200
- [x] `local_404.png`: `http://localhost:8080/khong-co.png` trả 404
- [x] `local_log.png`: `logs/access.log` có các request status 200 và 404
- [x] `local_terminal.png`: PowerShell đang chạy Caddy

**Public (GitHub Pages, https://21127636.github.io/nhom12-porfolio/)**
- [x] `public_site.png`: trang chạy trên GitHub Pages
- [x] `public_network.png`: Network của bản public, `index`, `styles.css`, `app.js` đều 200

## 6. Giải thích một cặp request/response đã quan sát

**Request:** `GET http://localhost:8080/styles.css`
- **Initiator:** `index.html` dòng 13, thẻ `<link rel="stylesheet" href="styles.css">`. Browser đọc HTML, gặp thẻ link nên gửi thêm request này.
- Header gửi đi có `Referer: http://localhost:8080/` (trang đã yêu cầu file) và `Sec-Fetch-Dest: style`.

**Response:** `200 OK`
- `Content-Type: text/css; charset=utf-8` → browser hiểu body là CSS và áp dụng cho trang.
- `Content-Length: 9245` → đúng bằng kích thước file `docs/styles.css`.
- `Server: Caddy` → response đến từ web server Caddy chạy trên máy.

**Đối chiếu phía server:** dòng tương ứng trong `logs/access.log` có `"uri":"/styles.css"`, `"status":200`, `"size":9245`.

**Hai request 404 không do trang gửi:** `/favicon.ico` (browser tự hỏi icon cho tab) và `/.well-known/appspecific/com.chrome.devtools.json` (Chrome DevTools tự hỏi khi mở F12). Cả hai đều không có file nên Caddy trả 404.

## 7. Lỗi thường gặp đã kiểm tra

- **Trang mất CSS:** xem request `styles.css` trong Network; nếu 404 thì kiểm tra lại đường dẫn trong HTML và vị trí `root`.
- **`app.js` có Content-Type là `text/plain` trên Windows:** một số máy Windows ghi sai kiểu `.js` trong registry. Có thể sửa bằng cách thêm `header /app.js Content-Type "text/javascript; charset=utf-8"` vào Caddyfile.
- **Chạy `caddy run` ở sai thư mục:** Caddy không thấy Caddyfile nhưng vẫn chạy với cấu hình rỗng, không báo lỗi gì, còn trình duyệt thì báo không kết nối được `localhost:8080`. Cách xử lý: `cd` vào đúng thư mục `Block2/` rồi chạy lại.

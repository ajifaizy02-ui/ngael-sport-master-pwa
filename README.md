# Ngael Sport Master — Season 2 (PWA)

Frontend responsif untuk HP dan desktop. Seluruh menu berada dalam satu aplikasi: dashboard, pendaftaran, data peserta, pembayaran, e-ticket, QR scanner, promo, laporan, admin/role, dan pengaturan.

## Struktur
- `index.html` — aplikasi utama dan scanner QR.
- `manifest.json` — metadata instalasi PWA.
- `service-worker.js` — cache shell aplikasi saja; tidak menyimpan data peserta/transaksi.
- `assets/` — ikon aplikasi.

## Deploy GitHub Pages
1. Upload seluruh isi folder ini ke root repository `ngael-sport-master-pwa` pada branch `main`.
2. GitHub → Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save.
3. Buka URL Pages yang diberikan GitHub menggunakan HTTPS.
4. Pada HP, buka URL tersebut lalu pilih **Add to Home Screen / Install app**.

## Integrasi backend — WAJIB sebelum produksi
GitHub Pages tidak menyediakan `google.script.run`. Frontend ini memakai JSONP (`GET ?action=...&payload=...&callback=...`) supaya dapat membaca respons dari Google Apps Script lintas domain. Backend Season 2 harus menyediakan handler JSONP yang memvalidasi sesi dan role di server.

Aksi yang dipanggil frontend saat ini:
- `login` dengan `{pin}` → `{success:true, token, role, user}`
- `logout` dengan `{token}`
- `getParticipants` → array atau `{participants:[...]}`
- `registerOrder` dengan `{name, phone, qty, promo, note}`
- `updatePayment` dengan `{id, status:'LUNAS'}`
- `getTicket` dengan `{id}` → `{ticket:{ticketId,name,qr,status}}`
- `checkIn` dengan `{qr}` → `{success,message,name,id}`

**Jangan masukkan URL Season 1.** URL backend diisi melalui menu Pengaturan dan disimpan lokal pada perangkat. Jika Code.gs Season 2 yang aktif belum memiliki handler JSONP dan nama aksi di atas, backend harus disesuaikan terlebih dahulu. Jangan deploy ke pengguna/panitia sebelum uji login, otorisasi role, transaksi, pembayaran, penerbitan tiket, check-in, dan audit log.

## Catatan keamanan
- Semua otorisasi dan validasi transaksi harus ditegakkan di backend.
- SUPER ADMIN memiliki hak penuh; audit log harus append-only/read-only.
- Jangan cache API, data peserta, QR, pembayaran, token, atau respons login.
- Kamera membutuhkan HTTPS dan izin kamera dari browser.

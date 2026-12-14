# Simulasi CAT TKP HOTS (45 Soal • 60 Menit)

Proyek web statis untuk latihan soal **TKP HOTS** dengan struktur rapi yang mudah diedit langsung di GitHub dan di-host lewat **GitHub Pages**.

## Struktur Folder & File
- `index.html` — Tata letak halaman awal, layar ujian CAT, dan ringkasan hasil.
- `style.css` — Styling responsif (desktop & mobile).
- `questions.js` — Bank 45 soal TKP HOTS (6 aspek BKN), bobot skor 1–5 per opsi, dan pembahasan.
- `app.js` — Timer 60 menit, pintasan keyboard, kalkulasi skor per aspek, ekspor **Pembahasan PDF**, dan kirim nilai ke Google Sheets.
- `apps-script/Code.gs` — Kode Google Apps Script untuk menerima data nilai ke Google Sheets.

## Panduan Singkat di GitHub
1. Buat repository baru di GitHub dan unggah seluruh file di atas.
2. Aktifkan **GitHub Pages** di *Settings → Pages → Deploy from a branch* (`main`, `/ (root)`).
3. Pasang `apps-script/Code.gs` pada *Extensions → Apps Script* di Google Sheets, lalu *Deploy* sebagai **Web app** (*Execute as: Me*, *Who has access: Anyone*).
4. URL Google Sheets (`https://script.google.com/macros/s/AKfycbxD_GzVA2HJvlwwN3DO5jw7sIBXoEKRthG14EsWfBicylZmuGh7gMcUqy9YirahFgjyXQ/exec`) sudah terpasang di `CONFIG.GOOGLE_SHEET_WEBAPP_URL` pada file `app.js`.

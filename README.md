# Bagas Prasetiyo — Personal Portfolio

Portofolio React + Vite dengan arahan visual dari video referensi: hero mountain cinematic, navigasi pill sederhana, bagian About bernuansa navy dengan pola topografi, timeline, tab Projects/Certificates/Awards, galeri terang, dan Contact.

## Menjalankan di GitHub Codespaces

1. Upload atau extract folder project ini ke repository GitHub.
2. Buka repository, pilih **Code → Codespaces → Create codespace**.
3. Di terminal Codespaces jalankan:

   ```bash
   npm install
   npm run dev
   ```

4. Saat muncul notifikasi port, pilih **Open in Browser** untuk membuka preview.

## Menambahkan foto profil

- Siapkan foto profil dengan format JPG.
- Beri nama file `profile.jpg`.
- Upload ke folder `public/`.
- Foto akan otomatis menggantikan placeholder inisial `BP`.

## Mengubah isi portofolio

Edit `src/data.js` untuk mengubah:
- Bio Indonesia dan English
- Email dan tautan media sosial
- Pendidikan dan pengalaman
- Daftar proyek
- Sertifikat dan penghargaan
- Skills

Untuk menambahkan gambar sertifikat, letakkan file di folder `public/` lalu isi properti `image` pada data sertifikat, misalnya `/sertifikat-1.jpg`.

## Build untuk production

```bash
npm run build
npm run preview
```

Output production akan dibuat di folder `dist/`.

## Catatan

- Email pada form kontak masih `hello@example.com`. Ganti dengan email yang ingin ditampilkan di `src/data.js`.
- Konten pendidikan, pengalaman, proyek, dan sertifikat masih berupa contoh/placeholder. Ganti dengan data asli sebelum dipublikasikan.
- Foto background hero menggunakan URL gambar Unsplash sehingga membutuhkan koneksi internet.

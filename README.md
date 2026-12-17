# A Quiet Kind of Beginning

Surat digital statis (Next.js static export) untuk GitHub Pages. Tanpa backend, tanpa pelacak, tanpa cookie.

## Menjalankan di komputer
Butuh Node 22.
```
npm ci
npm run dev        # pengembangan
npm run check      # verify naskah + typecheck + lint + build + verifikasi output
```

## Deploy ke GitHub Pages (langkah demi langkah)
1. Buat repository baru di GitHub (publik atau privat sesuai paket GitHub kamu).
2. Upload **semua isi folder ini**, termasuk folder tersembunyi `.github`, ke branch `main` (drag & drop di web GitHub, atau `git push`).
3. Buka **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Buka tab **Actions**, tunggu workflow **Deploy** berwarna hijau (atau klik *Run workflow*).
5. URL situs muncul di **Settings → Pages** (biasanya `https://USERNAME.github.io/NAMA-REPO/`).

Base path dihitung otomatis oleh workflow, jadi sama-sama jalan untuk `username.github.io/nama-repo/` maupun `username.github.io/`.

**Memperbarui:** ubah file, commit ke `main`, situs terbit ulang otomatis.

> Halaman GitHub Pages bisa dibuka siapa pun yang tahu URL-nya, dan isi repo publik bisa dibaca orang. Halaman ini memakai `noindex`, tetapi itu **bukan** proteksi akses.

## Integritas naskah
- Satu-satunya sumber teks: `src/content/letter.ts`. Jangan diedit.
- `npm run verify` membandingkan SHA-256 naskah dengan `scripts/manuscript.sha256`.
- Sidik jari terkunci: `4eaec94094e9aa9b02b8ed6cdadd5c7ccc630fe4fe51b7b6ae58f1069f79f932` (46 paragraf, diverifikasi karakter demi karakter terhadap naskah asli pada 17 Des 2026).
- `npm run verify:output` (setelah build) memastikan 46 paragraf muncul di `out/index.html`, berurutan, tepat sekali.
- Label bab ("01 The Quiet Ending", dst.) ada di `src/content/sections.ts`; itu metadata antarmuka, bukan bagian naskah.

## Struktur singkat
`src/content/letter.ts` (naskah) · `src/content/sections.ts` (metadata bab, hiasan, interlude) · `src/components/` (Opening, EditorialSection, Interlude, Botanical, Reveal, ReadingExperience, Closing) · `src/app/globals.css` (token warna, atmosfer tiap bagian).

## Status
**Sudah dijalankan dan lolos** (sandbox Linux, Node 22): `npm install`/`npm ci`, `tsc --noEmit`, ESLint, `next build` (static export), `verify`, `verify:output`, QA Playwright/Chromium di 360/390/430/768/1024/1440 px (tanpa overflow horizontal, tanpa error console), build dengan base path repo, navigasi bab + Escape, reduced motion, mode tanpa JavaScript.

**Belum / batasan:**
- Belum diuji di perangkat Android/iOS sungguhan atau Safari/Firefox. Hanya Chromium headless.
- Font memakai `@fontsource` + `next/font/local`, bukan `next/font/google` (sandbox tidak bisa menjangkau Google Fonts; hasil akhirnya tetap self-hosted).
- Tidak ada foto editorial; atmosfer dibuat dari SVG dan CSS.
- Transisi antarbagian memakai gradien CSS yang saling menyambung; belum ada animasi pudar ornamen berbasis scroll saat berganti bagian.
- Belum diuji di GitHub Actions sungguhan (workflow belum pernah berjalan di GitHub).
- Kontras teks kecil diperiksa lewat inspeksi visual dan pemilihan warna, belum dengan alat audit otomatis.

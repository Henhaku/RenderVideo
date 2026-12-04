# Kemarau panjang dalam sejarah (Remotion, 9:16)

Render otomatis di GitHub Actions (tanpa komputer sendiri):

1. Buat repositori baru di GitHub, lalu unggah isi folder ini lewat browser (Add file, Upload files).
2. Folder tersembunyi `.github` sering tidak ikut terunggah. Kalau tidak ada: Add file, Create new file, ketik nama `.github/workflows/render-video.yml`, lalu tempel isi berkas `render-video.yml.contoh`.
3. Buka tab Actions, pilih Render video, klik Run workflow, isi ID komposisi `Kemarau`, lalu tunggu selesai.
4. Unduh MP4 dari bagian Artifacts di halaman hasil run.

Isi: narasi `public/vo/narasi.wav`, musik dan efek `public/audio/bgm.wav` (dibuat ulang dengan `python3 scripts/make_bgm.py` bila `src/timing.ts` diubah), timing di `src/timing.ts`.
Render lokal: `npm install` lalu `npx remotion render Kemarau out/video.mp4`.

# Ketikin Aja

Landing page jasa ketik. Dibuat dengan Next.js (App Router, TypeScript) dan Tailwind CSS. Halamannya statis, jadi bisa ditaruh di Vercel atau hosting biasa.

## Menjalankan di komputer

Butuh Node.js 20.9 atau lebih baru.

```bash
npm install
npm run dev
```

Buka http://localhost:3000 di browser.

## Yang sering diganti

| Mau ganti apa | Berkasnya |
| --- | --- |
| Nomor WhatsApp, harga, layanan, tanya jawab | `src/config/situs.ts` |
| Alamat situs dan judul di Google | `url` dan `judul` di `src/config/situs.ts` |
| Warna | bagian atas `src/app/globals.css` |
| Judul dan kalimat pembuka | `src/components/pembuka.tsx` |
| Logo | `src/components/logo.tsx`, ikon tab di `src/app/layout.tsx` |

Nomor WhatsApp boleh ditulis `0812...` atau `62812...`. Selama kosong, semua tombol kirim membuka penghitung harga, dan ada tulisan "Masih draf" di atas halaman. Setelah diisi, tombolnya langsung membuka WhatsApp.

## Menaruh di internet

### Vercel

1. Isi nomor WhatsApp di `src/config/situs.ts`.
2. Simpan proyek ini di GitHub, tanpa folder `node_modules`, `.next`, dan `out`.
3. Di Vercel pilih **Add New**, **Project**, lalu pilih repositorinya.
4. Biarkan semua setelan bawaannya, lalu tekan **Deploy**.

Paket gratis Vercel (Hobby) menurut [ketentuannya](https://vercel.com/legal/terms) cuma buat pemakaian pribadi atau nonkomersial (dibaca 30 Desember 2026). Halaman jasa berbayar termasuk pemakaian usaha, jadi cek dulu paket yang cocok.

### Kenapa request-nya sedikit

- Halamannya statis penuh, jadi nggak ada function, middleware, ISR, atau optimasi gambar yang ikut terhitung.
- CSS dan ikon tab ditulis langsung di HTML. JavaScript digabung jadi 4 berkas, dan 2 huruf disimpan di `src/huruf`.
- Semua gambar digambar dari kode, dan nggak ada request ke situs lain.
- `vercel.json` menyuruh browser menyimpan JavaScript dan huruf selama setahun, dan HTML selama 5 menit. Jadi perubahan harga paling lambat kelihatan 5 menit setelah deploy.

| Diukur dari hasil build | Sebelum | Sesudah |
| --- | --- | --- |
| Request saat pertama dibuka | 10 | 7 |
| Ukuran terkirim (Brotli) | 328 KB | 285 KB |
| Request tambahan saat digulir dan diklik | 0 | 0 |
| Dibuka lagi dalam 5 menit | 1 | 0 |

Diukur di mesin WebKit dengan server lokal yang meniru aturan simpan Vercel. Ikon tab nggak ikut terhitung di angka ini, dan dulu ikon itu satu request lagi.

Setelan `inlineCss` dan `turbopackChunking` di `next.config.ts` masih berstatus eksperimen di Next.js. Kalau nanti Next.js dinaikkan versinya dan build-nya bermasalah, hapus blok `experimental` itu. Halamannya tetap jalan, cuma request-nya lebih banyak.

### Hosting biasa

Jalankan `npm run build`, lalu upload semua isi folder `out/` ke folder utama domain kamu (biasanya `public_html`). Kalau ditaruh di subfolder, isi `basePath` dulu di `next.config.ts`.

## Nambah komponen dari luar

Proyek ini sudah disiapkan untuk shadcn/ui lewat `components.json`. Contoh menambah komponen:

```bash
npx shadcn@latest add dialog
```

Hasilnya masuk ke `src/components/ui`. Kalau ditanya mau menimpa berkas yang sudah ada, pilih tidak, karena tombol dan slider di sini sudah disesuaikan.

## Contoh sebelum dan sesudah

Isinya ada di `src/components/contoh.tsx`, di daftar `contoh`. Tiap baris berisi pasangan tulisan tangan dan ketikannya, supaya sejajar waktu digeser.

## Sumber dan lisensi

| Komponen | Dipakai untuk | Lisensi |
| --- | --- | --- |
| Next.js, React | kerangka halaman | MIT |
| Tailwind CSS, tw-animate-css | gaya dan animasi | MIT |
| Radix UI | slider, pilihan layanan, buka-tutup isi pesan | MIT |
| Motion | gerak saat digulir | MIT |
| NumberFlow | angka harga yang bergulir | MIT |
| Lucide | ikon | ISC |
| class-variance-authority | varian tombol | Apache-2.0 |
| clsx, tailwind-merge | penggabung kelas | MIT |
| Figtree, Caveat | huruf, berkas dan lisensinya di `src/huruf`. Caveat dipangkas ke huruf dasar | OFL-1.1 |

Komponen di `src/components/ui` ditulis untuk proyek ini dengan pola shadcn/ui (MIT) di atas Radix UI. Logo, gambar di kartu, dan animasi catatan dibuat khusus untuk Ketikin Aja.

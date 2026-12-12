# Standar Kode

- Gunakan TypeScript strict; hindari `any`, type assertion yang tidak perlu, dan non-null assertion.
- Ikuti ESLint dan format repository. Gunakan nama yang menggambarkan tanggung jawab; tetap dekatkan kode dengan modul pemiliknya.
- Gunakan Server Component secara default di App Router. Tambahkan `"use client"` hanya jika interaktivitas/browser API mengharuskannya.
- Validasi data pada batas input dan tangani error secara eksplisit; jangan menyembunyikan kegagalan dengan fallback sukses.
- Tambahkan test yang fokus pada perilaku baru atau bug yang diperbaiki. Jangan menguji implementasi internal yang tidak menjadi kontrak.
- Jangan menambahkan dependency, fitur bisnis, konfigurasi keamanan, atau komentar yang tidak dibutuhkan.
- Jangan memasukkan secret atau data sensitif ke source, log, dokumentasi, maupun test fixture.

Jalankan `npm run lint`, `npm run typecheck`, dan `npm run test`; jalankan `npm run build` sebelum integrasi perubahan konfigurasi/aplikasi.

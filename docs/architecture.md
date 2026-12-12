# Arsitektur

## Keputusan awal

- **Framework:** Next.js App Router; route dan root layout berada di `src/app/`.
- **UI:** React; komponen bersama berada di `src/components/`, domain yang kelak diminta di `src/features/`.
- **Bahasa:** TypeScript strict. Alias `@/*` menunjuk ke `src/*`.
- **Package manager/runtime:** npm dan Node.js 20.9+.
- **Styling:** belum dipilih karena belum ada kebutuhan UI selain halaman placeholder. Tidak memasang framework CSS.
- **Data/backend:** belum ditentukan; tidak ada database atau integrasi eksternal yang diasumsikan.
- **Quality:** ESLint, `tsc --noEmit`, Vitest, Testing Library, dan production build Next.js.

## Struktur sumber

- `src/app/`: route, layout, dan metadata Next.js.
- `src/components/`: reusable UI lintas area.
- `src/features/`: modul fitur/domain yang ditambahkan sesuai kebutuhan.
- `src/hooks/`: reusable React hooks.
- `src/lib/`: helper dan integrasi teknis.
- `src/types/`: tipe bersama bila tipe tidak lebih tepat tinggal dekat modul pemiliknya.
- `tests/`: integration test tingkat aplikasi. Unit test dapat tinggal berdampingan dengan modul.

Direktori dibuat dengan file `.gitkeep` jika belum punya implementasi. Jangan menambah lapisan/abstraksi sebelum ada use case yang membutuhkannya.

## Environment

File lokal `.env.local` diabaikan Git. `.env.example` hanya mendokumentasikan nama dan contoh nilai non-rahasia. Variabel `NEXT_PUBLIC_*` dianggap publik dan tidak boleh memuat secret.

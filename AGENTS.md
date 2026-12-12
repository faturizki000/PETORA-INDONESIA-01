# Instruksi Utama Pengembangan

Dokumen ini adalah pintu masuk dan sumber instruksi utama untuk semua AI agent maupun kontributor otomatis di repository ini. **Baca dokumen ini sebelum melakukan pekerjaan.** Instruksi spesifik peran berada di [`.agents/`](./.agents/) dan tidak boleh mengesampingkan dokumen ini.

## Tujuan proyek

Menyiapkan fondasi pengembangan yang aman, dapat diuji, dan dapat dikembangkan secara paralel untuk aplikasi Next.js. Jangan menambah fitur bisnis, domain produk, atau integrasi eksternal yang belum diminta.

## Standar teknologi

- Node.js 20.9+ dan npm; commit `package-lock.json` dan gunakan `npm ci` pada CI.
- Next.js App Router, React, dan TypeScript strict. Kode aplikasi berada di `src/`.
- ESLint untuk lint, `tsc --noEmit` untuk pemeriksaan tipe, serta Vitest dan Testing Library untuk test.
- Ikuti keputusan dan batasan di `docs/architecture.md` serta `docs/coding-standards.md`.
- Gunakan dependency yang benar-benar diperlukan; jangan mengubah versi atau konfigurasi keamanan tanpa alasan dan persetujuan yang sesuai.

## Agent registry dan tanggung jawab

| Agent | Runtime profile | Instruksi | Tanggung jawab |
| --- | --- | --- | --- |
| Orchestrator | [`.github/agents/orchestrator.agent.md`](./.github/agents/orchestrator.agent.md) | [`.agents/orchestrator.md`](./.agents/orchestrator.md) | Rencana, task, dependensi, delegasi native, integrasi, dan validasi akhir |
| Architect | [`.github/agents/architect.agent.md`](./.github/agents/architect.agent.md) | [`.agents/architect.md`](./.agents/architect.md) | Arsitektur, batas modul, standar teknis, dan keputusan arsitektur |
| Developer | [`.github/agents/developer.agent.md`](./.github/agents/developer.agent.md) | [`.agents/developer.md`](./.agents/developer.md) | Implementasi TypeScript/React/Next.js dan perbaikan bug |
| Tester | [`.github/agents/tester.agent.md`](./.github/agents/tester.agent.md) | [`.agents/tester.md`](./.agents/tester.md) | Test otomatis dan pembuktian acceptance criteria |
| Reviewer | [`.github/agents/reviewer.agent.md`](./.github/agents/reviewer.agent.md) | [`.agents/reviewer.md`](./.agents/reviewer.md) | Review kualitas, bug, keamanan, dan konsistensi |
| Documenter | [`.github/agents/documenter.agent.md`](./.github/agents/documenter.agent.md) | [`.agents/documenter.md`](./.agents/documenter.md) | README, dokumentasi teknis, dan dokumentasi API |

Setiap agent wajib membaca `AGENTS.md` dahulu, lalu instruksi perannya. Orchestrator adalah pengendali alur kerja, bukan pengganti bukti implementasi atau hasil validasi.

Custom agent workspace tersedia pada `.github/agents/` untuk Copilot harness yang mendukung format tersebut. Orchestrator mendelegasikan melalui tool subagent native yang disediakan harness; nama tool/API dan custom-agent discovery dapat berbeda antar runtime. Instruksi `.agents/` adalah kontrak peran kanonis, bukan runtime mandiri.

## Orkestrasi dan task management

- Catat rencana dan setiap task di `.agent-workspace/` sebelum implementasi yang memerlukan koordinasi.
- Setiap task memiliki ID unik, objective, agent penanggung jawab, dependencies, file dalam scope, acceptance criteria, kebutuhan testing, status, dan execution report. Gunakan format di `.agent-workspace/tasks/TEMPLATE.md`.
- Status yang valid: `TODO`, `IN_PROGRESS`, `BLOCKED`, `REVIEW`, `TESTING`, `COMPLETED`.
- Perbarui status saat transisi; `COMPLETED` hanya setelah acceptance criteria lolos dan bukti validasi dicatat.
- Nyatakan dependensi secara eksplisit. Task independen boleh dikerjakan paralel; task dependen dimulai setelah prasyaratnya terpenuhi.
- Gunakan autonomous loop `ANALYZE → PLAN → DELEGATE → EXECUTE → INTEGRATE → TEST → REVIEW → REPORT → NEXT TASK`; lanjutkan task siap tanpa meminta instruksi ulang selama masih dalam scope yang disetujui.
- Tetapkan pemilik file atau kelompok file untuk setiap pekerjaan paralel. Jangan mengedit file yang sama secara bersamaan. Gunakan native isolated session/worktree API jika tersedia; subagent dengan context terpisah belum tentu memiliki workspace terpisah.
- Jika hanya ada subagent di shared working tree, batasi paralelisme ke tugas read-only dan serialkan edit. Jika runtime agent tidak tersedia, kerjakan berurutan dan nyatakan keterbatasannya.
- Orchestrator meninjau perubahan dan menyelesaikan konflik sebelum integrasi; jangan menimpa pekerjaan agent lain.
- Catat kegagalan/hasil tidak lengkap, tandai `BLOCKED`, dan kumpulkan error/log yang tersedia. Jangan menganggap klaim agent sebagai bukti atau menandai task selesai tanpa verifikasi independen.
- Hentikan loop dan minta keputusan bila perlu keputusan arsitektur penting, konflik tak terselesaikan, credential/permission baru, tindakan destruktif, atau scope berubah.

## Dependency management

- Gunakan npm dan `package-lock.json`; ubah manifest dan lockfile bersama-sama melalui npm.
- Tambahkan hanya dependency yang diperlukan, pilih versi yang kompatibel, dan jalankan ulang validasi.
- Jangan menginstal paket secara global atau melewati audit/validasi CI untuk menyembunyikan error.

## Git workflow

- Buat perubahan dalam branch kerja; jangan push, merge, atau mengubah pengaturan repository tanpa otorisasi.
- Buat perubahan kecil yang fokus. Jangan menghapus atau membuang perubahan yang bukan bagian task.
- Gunakan worktree terpisah untuk kontribusi paralel dan integrasikan melalui review, bukan menyalin perubahan tanpa pemeriksaan.
- Pull request harus menjelaskan tujuan, perubahan, test yang dijalankan, risiko, dan tindakan manual. Gunakan `.github/PULL_REQUEST_TEMPLATE.md`.

## Testing dan quality gate

Untuk perubahan kode, jalankan sekurang-kurangnya `npm run lint`, `npm run typecheck`, dan `npm run test`. Jalankan `npm run build` untuk perubahan aplikasi, konfigurasi, dependency, atau sebelum menyatakan fondasi siap. Tambahkan test fokus untuk perilaku baru/perbaikan dan kasus tepi yang relevan.

Jangan menyatakan perintah lolos jika belum menjalankannya. Catat perintah dan hasil aktual pada execution report; jelaskan kegagalan atau validasi yang dilewati.

## Code review

- Semua perubahan harus direview sebelum integrasi.
- Periksa correctness, regresi, aksesibilitas, performa yang relevan, tipe, error handling, security, dan kesesuaian arsitektur.
- Temuan harus menyertakan file/baris, dampak, dan tindakan yang disarankan. Jangan menutup temuan tanpa bukti perbaikan atau alasan yang terdokumentasi.

## Keamanan

- Jangan menyimpan, mencetak, atau mengirim credential, token, private key, maupun data sensitif. Gunakan environment variable; `.env*` lokal tidak boleh dilacak kecuali `.env.example`.
- Prefix `NEXT_PUBLIC_` hanya untuk nilai non-rahasia yang memang aman dikirim ke browser.
- Validasi input pada batas kepercayaan; hindari `eval`, shell command yang tidak aman, dan kebocoran informasi.
- Jangan menjalankan perintah destruktif, push/merge, mengubah branch protection, secrets, atau konfigurasi keamanan repository tanpa otorisasi eksplisit.
- Tinjau dependency dan permission workflow seminimal mungkin.

## Kriteria penyelesaian dan pelaporan

Task selesai bila seluruh acceptance criteria terpenuhi, perubahan direview, test relevan lulus, dan execution report menyebutkan bukti. Laporan harus menyebutkan ringkasan, file yang berubah, task/status, validasi beserta hasilnya, risiko, serta tindak lanjut/manual action. Orchestrator melakukan validasi akhir dan tidak menyimpulkan sukses dari keberadaan file saja.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

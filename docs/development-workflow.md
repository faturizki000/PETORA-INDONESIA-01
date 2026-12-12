# Alur Pengembangan

## Sebelum perubahan

1. Baca root `AGENTS.md` lalu instruksi peran di `.agents/`.
2. Periksa status Git dan repository; jangan berasumsi file atau toolchain tersedia.
3. Catat rencana dan task memakai template di `.agent-workspace/`. Definisikan acceptance criteria, file scope, owner, dependency, dan test.

## Runtime agent dan paralelisme

Workspace Copilot mengenali custom agent di `.github/agents/*.agent.md`; kontrak rinci role ada di `.agents/`. Pilih Orchestrator untuk memulai alur terkoordinasi. Orchestrator menggunakan native subagent/task tool dan wajib membaca AGENTS.md serta role instruction sebelum delegasi. Tidak ada framework/dependency orkestrasi tambahan.

Ketersediaan tool dan discovery custom agent mengikuti harness aktif. Current runtime yang digunakan untuk inisialisasi menyediakan native subagent calls (`functions.task`) untuk agent type `explore`, `general-purpose`, `code-review`, `security-review`, dan `research`, serta nested session dengan opsi worktree (`functions.create_session`). Nama API tersebut spesifik host, bukan kontrak lintas harness. `functions.task` memberi context terpisah, bukan jaminan isolasi filesystem.

Jalankan task paralel hanya jika tidak ada ketergantungan dan scope file tidak tumpang tindih. Gunakan fitur workspace terisolasi milik runtime agent atau Git worktree:

```bash
git worktree add ../petora-task-<id> -b task/<id>
```

Satu task menguasai file dalam scope-nya. Koordinasikan perubahan file bersama sebelum mulai; jangan berbagi working tree untuk edit bersamaan. Integrasikan hasil hanya setelah review, periksa konflik dan diff, lalu hapus worktree spesifik setelah perubahan aman terintegrasi. Jangan menjalankan operasi destruktif terhadap worktree yang belum diperiksa atau belum disetujui pemiliknya. Jangan anggap worktree menyertakan uncommitted changes dari checkout utama; siapkan basis kerja yang tersedia untuk worker sebelum delegasi.

Jika native isolated worktree tidak tersedia, delegasikan analisis read-only secara paralel dan jalankan task edit secara berurutan. Setiap agent mengembalikan ringkasan, files, acceptance evidence, tests/hasil, dan blocker. Orchestrator mencocokkan hasil dengan task record; kegagalan/hasil tak lengkap ditandai `BLOCKED`, bukan diterima sebagai sukses.

Ikuti autonomous loop `ANALYZE → PLAN → DELEGATE → EXECUTE → INTEGRATE → TEST → REVIEW → REPORT → NEXT TASK`. Lanjutkan task siap berikutnya selama masih dalam scope dan kewenangan; hentikan untuk keputusan arsitektur penting, konflik yang tak terselesaikan, credential/permission baru, tindakan destruktif, atau perubahan scope.

Referensi format/runtime: [VS Code custom agents](https://code.visualstudio.com/docs/agent-customization/custom-agents), [custom-agent file reference](https://code.visualstudio.com/docs/agents/reference/custom-agent-file-reference), dan [subagents](https://code.visualstudio.com/docs/agents/run/subagents). Dukungan field/tool berbeda antar harness; validasi profile dan invocation pada harness yang dipakai sebelum mengandalkannya.

## Validasi dan pull request

Jalankan lint, typecheck, test, dan production build sesuai AGENTS.md. Catat hasil aktual dalam report. Gunakan [template pull request](../.github/PULL_REQUEST_TEMPLATE.md).

Task dapat menghasilkan branch/worktree dan commit terstruktur jika diperlukan; push, merge, serta pembuatan PR memerlukan otorisasi dan harus benar-benar dilakukan sebelum dilaporkan. Branch protection adalah rekomendasi yang perlu diaktifkan secara manual oleh administrator repository: wajibkan pull request review, status checks CI (lint, typecheck, test, build), dan larang force-push/deletion pada branch default. Tidak ada pengaturan repository yang diubah oleh inisialisasi ini.

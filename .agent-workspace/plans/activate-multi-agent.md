# Rencana Aktivasi Multi-Agent

1. Periksa instruksi pusat, konfigurasi role, dan API yang tersedia pada runtime.
2. Formalisasikan kontrak enam role: tujuan, tanggung jawab, scope, batasan, input, output, dan completion criteria.
3. Daftarkan role sebagai custom agent Copilot workspace di `.github/agents/`; izinkan Orchestrator memakai tool delegasi native.
4. Definisikan loop autonomous, dependency tracking, isolated worktree, integrasi, validasi, dan kondisi berhenti.
5. Jalankan dua task independen secara paralel dengan subagent native; uji pengumpulan hasil.
6. Verifikasi pemisahan workspace melalui nested session/worktree native jika runtime mengizinkan.
7. Jalankan quality gates dan laporkan kemampuan yang benar-benar terbukti serta keterbatasan.

## Temuan runtime awal

- Runtime menyediakan native `functions.task` dengan agent type `explore`, `general-purpose`, `code-review`, `security-review`, dan `research`. Tool ini membuat subagent di konteks terpisah; beberapa panggilan dapat diluncurkan paralel.
- Runtime menyediakan native `functions.create_session` dengan opsi `workspace` dan `worktree: true` untuk nested session di Git worktree terpisah.
- Custom agent workspace Copilot menggunakan `.github/agents/*.agent.md`; `tools: ['agent', ...]` memberikan akses delegasi native dalam harness yang mendukungnya.
- Konteks subagent yang terpisah tidak dengan sendirinya menjamin file terisolasi. Untuk edit paralel, gunakan session/worktree; bila tidak tersedia atau perubahan lokal belum bisa dipakai worker, batasi paralelisme ke tugas read-only dan serialkan edit.

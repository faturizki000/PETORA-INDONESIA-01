# PETORA Indonesia

Fondasi awal repository untuk aplikasi Next.js dengan App Router, React, dan TypeScript. Repository ini hanya menyediakan kerangka teknis; belum ada fitur bisnis.

## Mulai

Persyaratan: Node.js 20.9 atau lebih baru dan npm.

```bash
npm ci
npm run dev
```

Buka <http://localhost:3000>. Salin `.env.example` ke `.env.local` bila konfigurasi environment diperlukan. Jangan pernah mengisi credential ke file yang dilacak Git.

## Perintah kualitas

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

`npm run test:watch` menjalankan Vitest dalam mode watch. Struktur kode aplikasi berada di `src/`; unit dan integration test dapat ditempatkan berdampingan dengan kode atau di `tests/`.

## Sistem kerja agent

[`AGENTS.md`](./AGENTS.md) adalah instruksi proyek utama dan wajib dibaca sebelum bekerja. Enam custom agent Copilot didefinisikan di [`.github/agents/`](./.github/agents/) dan kontrak rinci tiap role di [`.agents/`](./.agents/). Orchestrator memakai native subagent/task tool pada harness yang mendukungnya; parallel writes hanya boleh dilakukan dengan workspace/worktree yang benar-benar terisolasi.

Koordinasi task, rencana, dan laporan dicatat di [`.agent-workspace/`](./.agent-workspace/). Gunakan Git worktree atau native isolated session untuk pekerjaan paralel; jika runtime tidak dapat menyediakan isolasi, kerjakan perubahan file secara berurutan. Lihat [alur pengembangan](./docs/development-workflow.md).

## Teknologi

- Next.js App Router, React, TypeScript strict
- npm sebagai package manager
- ESLint untuk lint
- Vitest dan Testing Library untuk unit/integration test
- GitHub Actions untuk lint, typecheck, test, dan production build

Keputusan arsitektur lebih lengkap ada di [docs/architecture.md](./docs/architecture.md), standar kode di [docs/coding-standards.md](./docs/coding-standards.md), dan alur kontribusi di [docs/development-workflow.md](./docs/development-workflow.md).

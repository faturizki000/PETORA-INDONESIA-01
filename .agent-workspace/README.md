# Ruang Kerja Agent

Semua agent membaca `AGENTS.md` di root sebelum menggunakan ruang kerja ini. Runtime custom agents untuk Copilot berada di `.github/agents/`; kontrak rinci setiap role ada di `.agents/`.

- `plans/`: rencana implementasi dan urutan fase.
- `tasks/`: satu catatan per task; gunakan [template task](./tasks/TEMPLATE.md).
- `reports/`: execution report dengan bukti hasil, mengikuti [template report](./reports/TEMPLATE.md).

ID task harus unik dan stabil. Gunakan status `TODO`, `IN_PROGRESS`, `BLOCKED`, `REVIEW`, `TESTING`, atau `COMPLETED`. Task paralel harus punya scope file non-overlap dan workspace terisolasi; catat dependency sebelum eksekusi. Gunakan native subagent untuk delegasi. Context agent terpisah tidak otomatis mengisolasi file; gunakan native isolated session/worktree untuk parallel writes, atau serialkan edit. Jangan menganggap file instruksi sebagai agent runtime yang berjalan sendiri.

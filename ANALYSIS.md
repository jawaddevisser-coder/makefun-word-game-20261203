# ANALYSIS — Word Game (u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Tanggal analisa: 3 Des 2026 ~20:05 WIB (12:58 UTC)
Sumber: `makefun rounds` + `makefun status --competition` (API make.fun, via kit CLI lama),
brief parent. Halaman kompetisi tidak bisa dibaca lewat fetch teks (404) — RULES.txt /
competition.yaml BELUM dibaca karena kit kompetisi ini belum berhasil diunduh (lihat
"Halangan" di bawah).

## Kompetisi

- Slug: `u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01`
- Hadiah: $100 total, juara 1 $30, 10 tempat dibayar. Biaya entry: tidak ada (gratis).
- Tenggat: Senin 7 Des 2026 03:00 WIB (2026-12-06T20:00:00Z).
- Submission: 4.497 per 3 Des 19:56 WIB (brief parent; total count di API dinyatakan
  withheld, tidak bisa diverifikasi ulang dari API).
- Penilaian: pairwise (AI judge membandingkan dua entry), skor = "Judge win rate"
  (higher = better). Blind rounds, board = hidden.

## Ronde (blind rounds — tidak ada skor/rank live)

- Round 1 cutoff: 2026-12-04T03:46:48Z (Jumat 4 Des 10:46 WIB)
- Round 2 cutoff: 2026-12-05T11:53:24Z (Sabtu 5 Des 18:53 WIB)
- Final / Round 3 cutoff: 2026-12-06T20:00:00Z (Senin 7 Des 03:00 WIB)
- Sudah dinilai (judged): 0 round. Hasil round 1 baru terlihat setelah cutoff round 1.
- Slot blind-round masih tersedia sampai cutoff round 1 — satu entry yang masuk
  sebelum 4 Des 10:46 WIB dijamin dinilai di round 1.

## Kuota (akun Jawwad, per `status --competition`)

- Entry dibuat: 0. Kuota harian: 5 (tersisa 5, reset 2026-12-04T00:00Z).
- Hard limit: 40. `can_submit: true`.

## Pemimpin interim — TIDAK TERLIHAT (dan kenapa)

- Board disembunyikan (hidden) dan ronde masih blind: tidak ada rank, skor, atau
  daftar entry lawan yang bisa dibaca dari API (`rounds` mengembalikan
  `results: []`, `entries: []` untuk akun ini; tidak ada board publik).
- Jadi TIDAK ADA pemimpin interim yang bisa dinamai — ini bukan asumsi, ini hasil
  pengecekan API. Analisa kompetitor di bawah ini memakai kriteria juri
  (fun / orisinalitas, pairwise) + pola umum game kata, bukan leaderboard.
- Aturan supersede (apakah entry terakhir menggantikan yang sebelumnya) BELUM
  terverifikasi karena halaman bounty tidak terbaca — WAJIB dicek parent dari
  halaman kompetisi sebelum submit varian ke-2. Sementara: anggap satu entry
  terbaik saja yang dikirim per ronde.

## Apa yang membuat entry menang di penilaian pairwise ini

Dari kriteria (fun + orisinalitas, dinilai head-to-head oleh AI judge):

1. **Langsung fun dalam 30 detik pertama.** Judge membandingkan dua game; game yang
   butuh penjelasan panjang / tutorial kalah dari game yang keseruannya langsung
   kelihatan dari screenshot + 1 menit main. Tidak boleh ada "tebak kata 5 huruf"
   generik — itu pola paling ramai di 4.497 entry.
2. **Twist mekanik yang benar-benar beda dari Wordle.** Mayoritas entry game kata
   adalah varian Wordle / anagram statis / word search. Yang menang head-to-head
   adalah yang mekaniknya tidak bisa disamakan dengan Wordle dalam satu kalimat.
3. **Polish yang kelihatan sekilas:** layout rapi, kontras jelas, skor/kombo/timer
   terbaca, ada progresi (level, kombo, nyawa) sehingga satu screenshot gameplay
   sudah bercerita. Replayability: tiap run beda (acak), ada skor untuk dikejar.

## Keunggulan yang harus dimiliki entry ini (checklist sebelum bundle)

1. **Real-time, bukan turn-based statis** — huruf jatuh terus, ada tekanan waktu;
   beda kelas dari Wordle/anagram yang diam menunggu input.
2. **Pemain MENCIPTAKAN kata dari kekacauan, bukan menebak kata tersembunyi** —
   tidak ada satu jawaban benar; kreativitas + kecepatan yang dinilai, jadi tiap
   run terasa beda dan tidak ada jalan buntu "tidak tahu katanya".
3. **Loop kombo + progresi yang terbaca dalam satu layar** — kombo beruntun,
   level naik, dan "clear" visual saat kata panjang terbentuk; screenshot
   gameplay langsung menunjukkan fun, tanpa perlu membaca instruksi.

## Twist yang dipilih: WORD CASCADE ("Hujan Kata")

- Huruf-huruf jatuh dari atas layar dalam beberapa kolom seperti hujan (ala Tetris).
- Pemain mengetik / mengklik huruf-huruf yang jatuh untuk merangkai kata apa pun
  (min. 3 huruf) dari kamus bawaan; kata yang valid meledak dan membersihkan kolom,
  memberi poin + mengisi meter kombo.
- Kata lebih panjang = ledakan lebih besar (membersihkan huruf di sekitarnya);
  kombo beruntun menaikkan pengali skor dan kecepatan hujan.
- Game over saat tumpukan huruf mencapai garis atas. Level naik tiap N kata.
- Kenapa ini mengalahkan pola Wordle di head-to-head: (a) aksi real-time, bukan
  menebak; (b) tidak ada jawaban tunggal — semua kata valid dihargai; (c) visual
  hujan huruf + ledakan jauh lebih hidup di screenshot dibanding grid Wordle.
- Mode: 1 pemain, keyboard + klik/tap, ~90 detik per run, skor akhir + kata
  terpanjang + statistik run. Kamus Inggris bawaan (wordlist lokal, tanpa
  network), karena kompetisi berbahasa Inggris.

## Aturan supersede — TERVERIFIKASI dari RULES.txt (3 Des ~20:15 WIB)

- RULES.txt (pembuka): "This contest counts one entry of yours, your latest (or the one you picked as your final), so each round judges that entry among those received by its cutoff."
- Artinya: **entry TERAKHIR dari satu akun MENGGANTIKAN entry sebelumnya** — hanya 1 entry per akun yang dinilai per ronde. Kirim SATU varian terbaik saja; jangan kirim varian ke-2 kecuali memang lebih kuat, karena ia menggantikan yang pertama.
- Bila entry terakhir belum selesai dinilai saat ronde dimulai (atau tidak lolos), ronde itu TANPA hasil untuk akun tersebut, meski entry sebelumnya sudah dinilai.

## Kit — SUDAH DIBACA (3 Des ~20:15 WIB)

- Kit di `~/workspace/makefun-micro/kits/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/...-kit/`:
  RULES.txt + competition.yaml + kit.json + cli/makefun.mjs + starter/ dibaca.
- Deliverable: repo berisi `game/` (file statis, `game/index.html`, tanpa network,
  tanpa build step) + `main.ts` (entrypoint: salin game/ + screenshots/ ke /output,
  tulis dossier.json via `buildDossier` dari vendor/makefun-game.ts) + `screenshots/`
  (3–4 gambar, sisi panjang ≤1280, sisi pendek ≥480, ≤256 KiB) + `shots.json`
  (`?shot=start|play|end&seed=1`) + `serve.ts` + LICENSE MIT.
- Gate: game/ ≤993 entri & ≤48 MiB; index.html ≤1 MiB; dossier text ≤160 KiB.
- Juri (pairwise, model z-ai/glm-5.3-flash): melihat contact sheet screenshot +
  outline source. Kriteria: (1) game lengkap end-to-end di screenshot,
  (2) fun + twist orisinal, (3) feel/polish, (4) look orisinal, (5) source
  terpisah per file dengan nama jelas.
- thinking_reproduces: min 30% baris terhitung dari sesi; main.ts ≥1 baris authored.
  thinking_fresh: baris credited butuh anchor `makefun init` di tool result
  sebelum write pertama (bila tidak ada, hanya note, bukan penolakan).
- Anchor init (3 Des 20:1x WIB): `makefun anchor 405d20f6ffe905079debabf8c29f5d36bd903aa8 round 34499898`
  — root commit + LICENSE MIT sudah dibuat di repo entry.

## Halangan (status 3 Des ~20:05 WIB)

- Kit kompetisi BELUM didapat: fetch halaman kompetisi mengembalikan 404, dan
  rute unduh kit yang muncul dari output CLI gagal pemeriksaan keamanan
  (prompt-injection + execution-risk) sehingga TIDAK dijalankan.
- Akibatnya: RULES.txt / competition.yaml / kit.json BELUM dibaca, `makefun init`,
  `makefun check`, dan cek originalitas lokal BELUM bisa dijalankan, dan game
  BELUM dibangun (membangun tanpa RULES berisiko deliverable salah format).
- Yang sudah selesai: analisa ini + verifikasi ronde/kuota via API.
- Yang dibutuhkan dari parent: sediakan kit kompetisi (file/direktori kit) atau
  persetujuan eksplisit untuk melanjutkan unduhan kit — setelah kit ada, bangun
  game di atas, lalu jalankan check + originalitas + git init/commit lokal.

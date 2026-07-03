# 🛠️ DevTools — Text Compare, JSON Viewer & Markdown Preview

> Kumpulan tools developer berbasis web untuk membandingkan teks, memformat JSON, dan mempratinjau Markdown — semua dalam satu aplikasi ringan.

---

## 📖 Deskripsi

**DevTools** adalah aplikasi web utilitas untuk developer yang menggabungkan tiga alat produktivitas dalam satu tampilan:

1. **Text Compare** — Bandingkan dua blok teks secara side-by-side dengan highlight perbedaan kata per kata. Mendukung auto-format untuk SQL, JSON, XML, YAML, HTML, JavaScript, dan Markdown.
2. **JSON Viewer** — Validasi dan visualisasikan JSON dalam bentuk tree yang interaktif. Bisa expand/collapse node, format otomatis, dan salin hasil.
3. **Markdown Preview** — Tulis Markdown di sisi kiri, lihat render-nya secara real-time di sisi kanan. Mendukung GitHub Flavored Markdown (GFM) termasuk tabel, task list, dan syntax highlighting pada code block.

Dibangun dengan React + TypeScript + Vite, ringan, tanpa backend, dan berjalan sepenuhnya di browser.

---

## ✨ Fitur

### ⇄ Text Compare
- Perbandingan diff level kata (word-level diff)
- Split view: Original vs Modified
- Auto-detect dan format otomatis untuk:
  - SQL, JSON, XML, YAML, HTML, JavaScript, Markdown
- Tombol Clear All

### {} JSON Viewer
- Validasi JSON secara real-time dengan pesan error yang jelas
- Tree view interaktif (expand / collapse all)
- Format JSON dengan indentasi rapi
- Indikator valid/invalid + statistik baris & karakter
- Salin hasil ke clipboard

### # Markdown Preview
- Editor + Preview berdampingan (Split View)
- Mode Source Only dan Preview Only
- Render GitHub Flavored Markdown (GFM):
  - Tabel, task list, strikethrough, autolink
- Syntax highlighting pada code block (tema GitHub Dark)
- Counter kata & baris
- Salin konten Markdown ke clipboard

---

## 🚀 Cara Menjalankan

### Prasyarat
- Node.js >= 18
- npm >= 9

### Install & Jalankan

```bash
# Clone repository
git clone <repo-url>
cd compare_word

# Install dependencies
npm install

# Jalankan development server
npm run dev
```

Buka browser di `http://localhost:5173`

### Build Production

```bash
npm run build
```

Output akan ada di folder `dist/`.

---

## 🧰 Tech Stack

| Library | Kegunaan |
|---|---|
| [React 19](https://react.dev) | UI framework |
| [TypeScript](https://www.typescriptlang.org) | Type safety |
| [Vite](https://vite.dev) | Build tool & dev server |
| [react-diff-viewer-continued](https://github.com/aeolun/react-diff-viewer-continued) | Diff visualization |
| [react-json-view-lite](https://github.com/AnyRoad/react-json-view-lite) | JSON tree viewer |
| [react-markdown](https://github.com/remarkjs/react-markdown) | Markdown renderer |
| [remark-gfm](https://github.com/remarkjs/remark-gfm) | GitHub Flavored Markdown |
| [rehype-highlight](https://github.com/rehypejs/rehype-highlight) | Syntax highlighting |
| [prettier](https://prettier.io) | Auto-format berbagai bahasa |
| [sql-formatter](https://github.com/sql-formatter-org/sql-formatter) | Format SQL queries |
| [lucide-react](https://lucide.dev) | Icon library |

---

## 📁 Struktur Project

```
src/
├── components/
│   ├── CompareTool.tsx     # Tab Text Compare
│   ├── JsonViewer.tsx      # Tab JSON Viewer
│   └── MarkdownPreview.tsx # Tab Markdown Preview
├── App.tsx                 # Root component + tab navigation
├── App.css                 # Global styles
└── main.tsx                # Entry point
```

---

## 📄 Lisensi

MIT © 2026 Fort

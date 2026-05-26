# Implementation Plan: To-Do List Daffa

## Overview

Implementasi aplikasi To-Do List berbasis React.js + Vite dengan desain glassmorphism. Pendekatan incremental: mulai dari struktur proyek dan model data, lalu komponen satu per satu, kemudian integrasi state di `Home`, diakhiri dengan styling dan testing.

## Tasks

- [x] 1. Inisialisasi struktur proyek dan konfigurasi
  - Buat proyek Vite dengan template `react` jika belum ada
  - Buat struktur folder: `src/components/Header/`, `src/components/TodoInput/`, `src/components/TodoItem/`, `src/components/TodoList/`, `src/pages/`
  - Tambahkan import font Poppins dari Google Fonts di `index.html`
  - Install dependensi testing: `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `fast-check`
  - Konfigurasi Vitest di `vite.config.js` (environment jsdom, globals, setupFiles)
  - Buat file `src/setupTests.js` untuk import `@testing-library/jest-dom`
  - Pastikan semua file komponen menggunakan ekstensi `.jsx` dan styling menggunakan `.module.css`
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5_

- [x] 2. Implementasi pure functions untuk logika bisnis
  - Buat file `src/utils/todoUtils.js` yang mengekspor fungsi-fungsi murni:
    - `addTodo(todos, text)` — menambah tugas baru ke array
    - `toggleTodo(todos, id)` — membalik `completed` pada tugas dengan `id` tertentu
    - `deleteTodo(todos, id)` — menghapus tugas dengan `id` tertentu
    - `deleteCompleted(todos)` — menghapus semua tugas dengan `completed === true`
    - `filterTodos(todos, filter)` — memfilter array berdasarkan status
  - Setiap fungsi harus mengembalikan array baru (immutable), tidak mengubah array asli
  - `addTodo` membuat objek Todo dengan `id: Date.now()`, `text: text.trim()`, `completed: false`, `createdAt: new Date().toLocaleDateString('id-ID')`
  - `addTodo` mengembalikan array tidak berubah jika `text.trim()` kosong
  - _Requirements: 2.1, 2.2, 4.4, 4.6, 6.2, 6.3, 7.2, 8.2, 9.3, 9.4_

  - [ ]* 2.1 Tulis property test untuk `addTodo` — Property 1
    - **Property 1: Penambahan tugas valid menambah panjang array tepat satu**
    - **Validates: Requirements 2.2, 4.2, 4.3, 4.6**
    - Gunakan `fc.array(todoArbitrary)` dan `fc.string({ minLength: 1 }).filter(s => s.trim().length > 0)`
    - Verifikasi `result.length === todos.length + 1`, `result.at(-1).text === text.trim()`, `result.at(-1).completed === false`

  - [ ]* 2.2 Tulis property test untuk `addTodo` — Property 2
    - **Property 2: Input whitespace ditolak dan tidak mengubah state**
    - **Validates: Requirements 4.4**
    - Gunakan `fc.stringOf(fc.constantFrom(' ', '\t', '\n'))`
    - Verifikasi `result.length === todos.length`

  - [ ]* 2.3 Tulis property test untuk `toggleTodo` — Property 3
    - **Property 3: Toggle hanya membalik `completed` tanpa mengubah properti lain**
    - **Validates: Requirements 6.2, 6.3**
    - Verifikasi `toggled.completed === !original.completed` dan `id`, `text`, `createdAt` tidak berubah

  - [ ]* 2.4 Tulis property test untuk `toggleTodo` — Property 4
    - **Property 4: Toggle dua kali adalah operasi identitas (round-trip)**
    - **Validates: Requirements 6.2**
    - Verifikasi `toggleTodo(toggleTodo(todos, id), id)` identik dengan `todos` awal

  - [ ]* 2.5 Tulis property test untuk `deleteTodo` — Property 5
    - **Property 5: Hapus tugas menghilangkan tepat satu elemen dari array**
    - **Validates: Requirements 7.2**
    - Verifikasi `result.length === todos.length - 1` dan tidak ada elemen dengan `id` tersebut

  - [ ]* 2.6 Tulis property test untuk `deleteCompleted` — Property 6
    - **Property 6: Hapus semua selesai hanya menyisakan tugas dengan `completed === false`**
    - **Validates: Requirements 8.2**
    - Verifikasi `result.every(t => t.completed === false)`

  - [ ]* 2.7 Tulis property test untuk `filterTodos` — Property 7
    - **Property 7: Filter menampilkan hanya tugas yang sesuai statusnya**
    - **Validates: Requirements 9.3, 9.4**
    - Verifikasi filter `'aktif'` hanya menghasilkan `completed === false` dan filter `'selesai'` hanya menghasilkan `completed === true`

  - [ ]* 2.8 Tulis property test untuk localStorage round-trip — Property 8
    - **Property 8: Serialisasi localStorage adalah operasi round-trip yang lossless**
    - **Validates: Requirements 3.1, 3.2**
    - Verifikasi `JSON.stringify(JSON.parse(JSON.stringify(todos))) === JSON.stringify(todos)`

- [x] 3. Checkpoint — Pastikan semua tests lulus
  - Jalankan `npx vitest --run` dan pastikan semua property tests lulus
  - Tanyakan kepada pengguna jika ada pertanyaan sebelum melanjutkan

- [x] 4. Implementasi komponen `Header`
  - Buat `src/components/Header/Header.jsx` dengan props `completedCount` dan `totalCount`
  - Tampilkan judul "📝 To-Do List Daffa"
  - Tampilkan teks ringkasan: `"{completedCount} tugas selesai dari {totalCount} total tugas"`
  - Tampilkan progress bar dengan lebar `totalCount === 0 ? 0 : (completedCount / totalCount) * 100` persen
  - Buat `src/components/Header/Header.module.css` dengan styling:
    - Judul: `font-size: 2rem`, warna putih, `font-weight: 700`
    - Progress bar: background gradient dari `#e91e8c` ke `#4a148c`
  - _Requirements: 10.1, 10.2, 10.3, 10.5, 10.6, 11.3, 11.4_

  - [ ]* 4.1 Tulis property test untuk `completedCount` dan `totalCount` — Property 9
    - **Property 9: `completedCount` dan `totalCount` selalu konsisten dengan isi array**
    - **Validates: Requirements 10.4, 10.6**
    - Verifikasi `completedCount === todos.filter(t => t.completed).length` dan `totalCount === todos.length`
    - Verifikasi `progressWidth >= 0 && progressWidth <= 100` untuk semua input termasuk `totalCount === 0`

  - [ ]* 4.2 Tulis unit tests untuk komponen `Header`
    - Test: menampilkan "0 tugas selesai dari 0 total tugas" saat `totalCount = 0`
    - Test: progress bar memiliki lebar `0%` saat `totalCount = 0`
    - Test: progress bar memiliki lebar `50%` saat `completedCount = 1, totalCount = 2`
    - _Requirements: 10.1, 10.2, 10.5, 10.6_

- [x] 5. Implementasi komponen `TodoInput`
  - Buat `src/components/TodoInput/TodoInput.jsx` dengan prop `onAdd`
  - Kelola state lokal `inputValue` menggunakan `useState`
  - Render elemen `input` teks dan tombol "➕ Tambah"
  - Handler tombol: panggil `onAdd(inputValue.trim())` hanya jika `inputValue.trim()` tidak kosong, lalu kosongkan input
  - Handler Enter: tambahkan `onKeyDown` yang memanggil handler yang sama saat `key === 'Enter'`
  - Buat `src/components/TodoInput/TodoInput.module.css` dengan styling:
    - Input: background transparan, `border: 2px solid rgba(255,255,255,0.2)`, `border-radius: 12px`, teks putih, placeholder `rgba(255,255,255,0.5)`
    - Tombol: gradient dari `#e91e8c` ke `#4a148c`, efek `scale(1.05)` saat hover
  - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 11.5, 11.6_

  - [ ]* 5.1 Tulis unit tests untuk komponen `TodoInput`
    - Test: `onAdd` dipanggil dengan teks yang benar saat tombol diklik
    - Test: `onAdd` dipanggil saat pengguna menekan Enter
    - Test: `onAdd` tidak dipanggil saat input kosong
    - Test: `onAdd` tidak dipanggil saat input hanya berisi spasi
    - Test: input dikosongkan setelah `onAdd` berhasil dipanggil
    - _Requirements: 4.2, 4.3, 4.4, 4.5_

- [x] 6. Implementasi komponen `TodoItem`
  - Buat `src/components/TodoItem/TodoItem.jsx` dengan props `todo`, `onToggle`, `onDelete`
  - Render: checkbox (`input type="checkbox"`), teks tugas, tanggal `createdAt`, tombol hapus 🗑️
  - Checkbox `checked` diikat ke `todo.completed`; `onChange` memanggil `onToggle(todo.id)`
  - Tombol hapus memanggil `onDelete(todo.id)`
  - Buat `src/components/TodoItem/TodoItem.module.css` dengan styling:
    - Item: `background: rgba(255,255,255,0.05)`, `border-radius: 12px`, `border: 1px solid rgba(255,255,255,0.1)`
    - Teks saat `completed`: `text-decoration: line-through`, `opacity: 0.5`
    - Tombol hapus: `opacity: 0` secara default, `opacity: 1` saat hover pada item
    - Hover item: `background: rgba(255,255,255,0.1)`, `transform: translateY(-2px)`
    - Animasi masuk: `@keyframes slideIn` dari `translateX(-20px)` dan `opacity: 0`
    - Checkbox kustom: border pink, background gradient saat `checked`
  - _Requirements: 5.3, 5.4, 5.5, 6.1, 7.1, 7.3, 7.4, 11.7, 11.8, 11.9, 11.10_

  - [ ]* 6.1 Tulis unit tests untuk komponen `TodoItem`
    - Test: teks ditampilkan dengan `line-through` saat `completed = true`
    - Test: teks ditampilkan tanpa dekorasi saat `completed = false`
    - Test: `onToggle` dipanggil dengan `id` yang benar saat checkbox diklik
    - Test: `onDelete` dipanggil dengan `id` yang benar saat tombol hapus diklik
    - _Requirements: 5.3, 5.4, 5.5, 6.1, 7.1_

- [x] 7. Implementasi komponen `TodoList`
  - Buat `src/components/TodoList/TodoList.jsx` dengan props `todos`, `activeFilter`, `onToggle`, `onDelete`, `onFilterChange`
  - Render tiga tab filter: "Semua", "Aktif", "Selesai"
  - Setiap tab memanggil `onFilterChange` dengan nilai filter yang sesuai saat diklik
  - Render daftar `TodoItem` menggunakan `.map()` pada array `todos` yang diterima
  - Tampilkan pesan "Belum ada tugas! Yuk tambahkan 🎉" saat `todos.length === 0`
  - Buat `src/components/TodoList/TodoList.module.css` dengan styling:
    - Tab filter: `border-radius: 20px`
    - Tab aktif: gradient pink-ungu, teks putih
    - Tab tidak aktif: border putih transparan, teks `rgba(255,255,255,0.6)`
  - _Requirements: 5.1, 5.2, 9.1, 9.2, 9.3, 9.4, 9.6, 11.11_

  - [ ]* 7.1 Tulis unit tests untuk komponen `TodoList`
    - Test: menampilkan pesan kosong saat array `todos` kosong
    - Test: merender jumlah `TodoItem` yang sesuai dengan panjang array
    - Test: `onFilterChange` dipanggil dengan nilai yang benar saat tab diklik
    - Test: tab aktif memiliki class CSS yang berbeda dari tab tidak aktif
    - _Requirements: 5.1, 5.2, 9.1, 9.6_

- [x] 8. Implementasi komponen `Home` dengan state management dan localStorage
  - Buat `src/pages/Home.jsx`
  - Inisialisasi state `todos` menggunakan lazy initializer dengan `try/catch` untuk membaca localStorage:
    ```jsx
    const [todos, setTodos] = useState(() => {
      try { return JSON.parse(localStorage.getItem('todos')) || []; }
      catch { return []; }
    });
    ```
  - Inisialisasi state `activeFilter` dengan nilai `'semua'`
  - Implementasi `useEffect` untuk menyimpan `todos` ke localStorage setiap kali `todos` berubah
  - Implementasi handler menggunakan fungsi dari `todoUtils.js`:
    - `handleAdd(text)` — memanggil `addTodo` dan memperbarui state
    - `handleToggle(id)` — memanggil `toggleTodo` dan memperbarui state
    - `handleDelete(id)` — memanggil `deleteTodo` dan memperbarui state
    - `handleDeleteCompleted()` — memanggil `deleteCompleted` dan memperbarui state
    - `handleFilterChange(filter)` — memperbarui `activeFilter`
  - Hitung `filteredTodos`, `completedCount`, dan `totalCount` sebagai computed values
  - Render `Header`, `TodoInput`, tombol "🗑️ Hapus Semua Selesai", dan `TodoList`
  - Tombol "Hapus Semua Selesai" dinonaktifkan/disembunyikan saat tidak ada tugas selesai
  - _Requirements: 2.3, 3.1, 3.2, 3.3, 3.4, 4.6, 6.2, 7.2, 8.1, 8.2, 8.3, 9.5, 10.4_

  - [ ]* 8.1 Tulis unit tests untuk komponen `Home`
    - Test: memuat data dari localStorage saat mount
    - Test: menyimpan data ke localStorage saat todos berubah
    - Test: fallback ke array kosong saat localStorage kosong atau data korup
    - Test: tombol "Hapus Semua Selesai" disabled saat tidak ada tugas selesai
    - _Requirements: 3.1, 3.2, 3.3, 8.3_

- [x] 9. Implementasi komponen `App` dan styling global
  - Buat `src/App.jsx` yang merender `<Home />`
  - Buat `src/App.module.css` dengan styling container utama:
    - Background: `linear-gradient(135deg, #0f0c29, #302b63, #24243e)`, `min-height: 100vh`
    - Container todo: `background: rgba(255,255,255,0.08)`, `backdrop-filter: blur(20px)`, `border: 1px solid rgba(255,255,255,0.15)`, `border-radius: 24px`, `max-width: 600px`, `padding: 2rem`
  - Pastikan font Poppins diterapkan pada seluruh elemen melalui CSS global
  - _Requirements: 1.1, 11.1, 11.2, 11.12_

- [x] 10. Checkpoint akhir — Pastikan semua tests lulus dan aplikasi terintegrasi
  - Jalankan `npx vitest --run` dan pastikan semua unit tests dan property tests lulus
  - Verifikasi semua komponen terhubung dengan benar melalui props
  - Verifikasi localStorage berfungsi (data tersimpan dan dimuat ulang)
  - Tanyakan kepada pengguna jika ada pertanyaan sebelum dianggap selesai

## Notes

- Tasks bertanda `*` bersifat opsional dan dapat dilewati untuk MVP yang lebih cepat
- Setiap task mereferensikan requirement spesifik untuk keterlacakan
- Pure functions di `todoUtils.js` memudahkan property-based testing tanpa perlu me-render komponen
- Property tests menggunakan `fast-check` dengan minimum 100 iterasi (`numRuns: 100`)
- Unit tests menggunakan `@testing-library/react` untuk pengujian berbasis perilaku pengguna
- Jalankan tests dengan `npx vitest --run` (mode single-run, bukan watch mode)

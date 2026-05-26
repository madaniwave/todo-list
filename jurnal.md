Nama        : Muhammad Daffa Madani
Kelas       : XI (Kelas 11)
Nama Proyek : To-Do List — Aplikasi Catatan Tugas

1. Definisi Stack & Arsitektur
*Jelaskan perencanaan tingkat tinggi (high-level planning) dari aplikasimu sebelum mulai menulis kode. Seorang
arsitek perangkat lunak harus tahu alat apa yang dipakai dan di mana meletakkannya.*
- Lingkungan Pengembangan: ReactJS dengan Vite
- Routing: `react-router-dom`
- Styling: [Pilih salah satu: CSS Murni / CSS Modules]
- Manajemen State: `useState` & `localStorage`
- AI Code Editor / LLM Assistant: [Contoh: Trae, ChatGPT, Claude, dll.]
Alasan Pemisahan Komponen:*Tuliskan alasan logismu mengapa kamu membagi komponen seperti Header,
Footer, atau Card. Bagaimana struktur folder `src/components` milikmu?*
> - Lingkungan Pengembangan : ReactJS dengan Vite
- Routing                 : Tidak digunakan (single page application)
- Styling                 : CSS Modules
- Manajemen State         : useState & localStorage
- AI Code Editor          : Kiro

Alasan Pemisahan Komponen:

Saya membagi aplikasi To-Do List menjadi 4 komponen utama
berdasarkan prinsip satu komponen satu tanggung jawab,
supaya kode lebih rapi dan mudah ditemukan kalau mau diedit.

- Header.jsx
  Hanya bertugas menampilkan judul "📝 To-Do List Daffa"
  dan progress bar yang menunjukkan berapa tugas sudah
  selesai dari total. Dipisahkan agar komponen lain tidak
  perlu urusan tampilan header. Data dikirim lewat props:
  completedCount dan totalCount dari Home.jsx.

- TodoInput.jsx
  Hanya menangani input teks dan tombol "Tambah".
  Di sinilah Spread Operator digunakan saat menambah tugas:
  setTodos([...todos, newTodo])
  Dipisahkan supaya logika "tambah tugas" tidak bercampur
  dengan logika "tampilkan daftar tugas".

- TodoItem.jsx
  Menampilkan SATU item tugas: checkbox selesai, teks tugas,
  tanggal dibuat, dan tombol hapus. Di sinilah .filter()
  digunakan saat user klik hapus. Dipisahkan karena komponen
  ini di-reuse untuk setiap item lewat .map() di TodoList.

- TodoList.jsx
  Bertugas me-render semua TodoItem dengan .map() dan
  menampilkan tab filter (Semua / Aktif / Selesai).
  Dipisahkan agar Home.jsx tetap fokus mengurus state saja.

Semua logika (tambah, hapus, toggle, filter) disimpan
langsung di Home.jsx sebagai fungsi di dalam komponen React,
bukan di file terpisah.

Struktur folder src/components/:
├── Header/    → Header.jsx + Header.module.css
├── TodoInput/ → TodoInput.jsx + TodoInput.module.css
├── TodoItem/  → TodoItem.jsx + TodoItem.module.css
└── TodoList/  → TodoList.jsx + TodoList.module.css

 2. Strategi Prompting
*Vibecoding membutuhkan kemampuan komunikasi yang jelas dengan AI. Tuliskan 1 atau 2 prompt andalan yang
kamu gunakan untuk membangun fitur kompleks (misalnya saat menyambungkan LocalStorage dengan form
contact).*
Prompt 1 (Fokus pada Logika / State):
> Prompt 1 — Fokus pada Logika / State:

"Buatkan Home.jsx sebagai pusat state untuk aplikasi To-Do
List. Semua logika harus ditulis langsung di dalam
komponen Home.jsx, jangan buat file JavaScript terpisah.

Gunakan useState dengan lazy initialization untuk load data
dari localStorage saat pertama buka:
  useState(() => {
    const saved = localStorage.getItem('todos-daffa')
    return saved ? JSON.parse(saved) : []
  })

Buat fungsi handleAdd yang WAJIB menggunakan Spread Operator:
  setTodos([...todos, newTodo])

Buat fungsi handleDelete yang WAJIB menggunakan .filter():
  setTodos(todos.filter(todo => todo.id !== id))

Tambahkan useEffect untuk simpan todos ke localStorage
setiap kali array todos berubah. Jangan gunakan file
utils atau file JavaScript (.js) terpisah — semua
fungsi harus ada di dalam Home.jsx saja."


Prompt 2 — Fokus pada UI / Animasi CSS Modules:

"Buatkan TodoItem.jsx yang menerima props: todo, onDelete,
onToggle. Styling dengan CSS Modules glassmorphism:
- Background item: rgba(255,255,255,0.05)
- Border-radius 12px, border 1px solid rgba putih 0.1
- Hover effect: background lebih terang + translateY(-2px)
- Jika todo.completed = true, tambahkan class .completed
  dengan text-decoration: line-through dan opacity: 0.5
- Tombol hapus opacity: 0 secara default, berubah jadi
  opacity: 1 hanya saat item di-hover menggunakan
  selector .item:hover .deleteBtn di CSS Modules
- Animasi masuk: @keyframes slideIn dari translateX(-20px)
  opacity 0 ke normal, durasi 0.3s"


Hasil Evaluasi Prompt:

Prompt 1 perlu dua kali koreksi. Pertama, Kiro awalnya
membuat file todoUtils.js terpisah yang berisi fungsi-
fungsi JavaScript murni — padahal saya belum mempelajari
konsep itu. Saya langsung minta Kiro menghapus file itu
dan memindahkan semua logikanya langsung ke Home.jsx.
Kiro juga ikut membuat file-file test (.test.jsx) yang
tidak saya butuhkan, jadi saya minta dihapus semua.

Prompt 2 langsung menghasilkan kode yang benar karena
saya sudah menyebutkan nama class dan selector CSS
Modules secara spesifik di dalam prompt.

Pelajaran: kalau ada yang tidak dimengerti dari kode
yang dihasilkan AI, jangan takut minta diubah dan
jelaskan alasannya. AI akan mengikuti instruksi kita.

3. Log Problem Solving
*Programmer sejati belajar dari error warna merah. Ceritakan minimal 1 masalah/bug paling menantang yang
kamu temui selama satu pekan ini.*
- Deskripsi Error / Bug: *Contoh: Data pesan di form kontak hilang saat halaman di-refresh.*
> Deskripsi Error / Bug:
Kiro membuat file todoUtils.js dan banyak file .test.jsx
yang berisi kode JavaScript murni dan kode testing yang
belum saya pelajari. Ketika saya coba baca kodenya,
saya tidak mengerti sama sekali apa yang ditulis di sana,
dan saya takut guru akan menanyakan kode tersebut
padahal saya tidak bisa menjelaskannya.

- Langkah Investigasi: *Bagaimana cara kamu mencari tahu letak kesalahannya? (Apakah pakai console.log?)*
> Saya buka satu per satu file yang dibuat Kiro dan
membacanya. File todoUtils.js berisi fungsi-fungsi
JavaScript yang berdiri sendiri tanpa React sama sekali.
File-file .test.jsx berisi kode testing menggunakan
library vitest dan @testing-library/react yang sama
sekali belum diajarkan di kelas.

Saya juga cek folder src/ dan menemukan ada subfolder
utils/ yang tidak ada di rencana awal saya. Itu
membuktikan Kiro menambahkan sesuatu di luar instruksi.

- Kolaborasi dengan AI: *Bagaimana kamu mengarahkan AI untuk membantu mencari solusi?*
> Saya memberi instruksi ke Kiro:

"Hapus semua file berikut karena saya belum mempelajari
JavaScript murni dan testing:
- src/utils/todoUtils.js
- src/utils/todoUtils.test.js
- Semua file *.test.jsx di semua folder komponen
- src/pages/Home.test.jsx
- src/setupTests.js

Setelah dihapus, pindahkan semua fungsi yang ada di
todoUtils.js langsung ke dalam Home.jsx sebagai fungsi
biasa di dalam komponen React. Saya hanya ingin file
.jsx dan .module.css, tidak ada file .js murni."

Kiro langsung menghapus 8 file sekaligus dan memindahkan
semua logikanya ke Home.jsx, lalu build ulang project
untuk memastikan tidak ada yang rusak.

- Solusi Akhir: *Jelaskan secara singkat logika pemecahan masalahnya (jangan sekadar copy-paste kode).*
> [Jelaskan logikanya, misal: "Ternyata saya harus menggunakan `useEffect` untuk memanggil data dari
`localStorage` saat komponen pertama kali dimuat."]
> Ternyata AI tidak selalu membuat kode sesuai level
pengetahuan kita — dia membuat kode yang menurutnya
"benar secara teknis" meskipun kita belum paham.
Solusinya adalah saya yang harus proaktif memberi tahu
batasan: "saya belum belajar ini, tolong jangan pakai."
Setelah semua fungsi dipindah langsung ke Home.jsx,
kode menjadi lebih sederhana dan saya bisa membacanya:
fungsi handleAdd pakai Spread Operator [...todos, newTodo],
fungsi handleDelete pakai .filter(), dan useEffect untuk
localStorage — semuanya ada di satu file yang sama.

4. Refleksi Pribadi
*Setelah 1 pekan mengerjakan proyek ini dengan metode Vibecoding, pelajaran berharga apa yang kamu
dapatkan tentang peran manusia sebagai 'Arsitek' dibandingkan AI sebagai 'Asisten Pengetik'?*
> Proyek To-Do List minggu ini mengajarkan saya pelajaran
yang tidak ada di buku: AI bisa membuat kode yang "benar"
tapi tidak cocok untuk saya.

Kiro membuat file todoUtils.js dan puluhan file testing
yang semuanya pakai konsep JavaScript tingkat lanjut yang
belum saya pelajari. Kalau saya hanya diam dan tidak
protes, saya akan menyerahkan kode yang tidak bisa saya
jelaskan ke guru. Itu bukan belajar — itu mencontek.

Momen yang paling penting buat saya adalah ketika saya
berani bilang ke Kiro: "Saya belum belajar ini, hapus
dan ganti dengan cara yang lebih sederhana." Kiro
langsung menurut. Di situlah saya sadar bahwa saya yang
pegang kendali, bukan AI-nya.

Saya juga benar-benar mengerti sekarang perbedaan
Spread Operator dan .filter():
- [...todos, newTodo] artinya: buat array baru yang
  isinya semua todo lama DITAMBAH satu todo baru.
  Array lama tidak berubah.
- todos.filter(todo => todo.id !== id) artinya: buat
  array baru yang hanya berisi todo yang id-nya BUKAN
  id yang mau dihapus. Todo yang cocok dibuang.

Saya paham konsep ini bukan karena AI yang mengajari,
tapi karena saya terpaksa membaca dan memahami kodenya
sendiri sebelum berani menyerahkan ke guru.

Kesimpulan saya: jadi Arsitek yang baik bukan hanya
soal bisa perintah AI — tapi juga tahu kapan harus
menolak hasil AI yang tidak sesuai. Itu yang paling
berharga dari pekan ini.







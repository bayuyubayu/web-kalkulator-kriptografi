# Kalkulator Enkripsi-Dekripsi Kriptografi Klasik

## Deskripsi Project
Program kalkulator enkripsi-dekripsi berbasis web dengan bahasa pemrograman JavaScript yang mengimplementasikan 5 algoritma cipher klasik.

## Struktur File
```
crypto-project/
│
├── index.html          # File HTML utama
├── styles.css          # File CSS untuk styling
├── crypto.js           # File JavaScript dengan implementasi cipher
└── README.md           # Dokumentasi project
```

## Algoritma yang Diimplementasikan

### 1. Vigenere Cipher (26 Huruf Alfabet)
- Enkripsi: C = (P + K) mod 26
- Dekripsi: P = (C - K) mod 26
- Parameter: Kunci berupa teks (contoh: SECRET)

### 2. Affine Cipher
- Enkripsi: C = (a × P + b) mod 26
- Dekripsi: P = a⁻¹ × (C - b) mod 26
- Parameter: Kunci a dan b (a harus koprima dengan 26)

### 3. Playfair Cipher (26 Huruf Alfabet)
- Menggunakan matriks 5×5 (J digabung dengan I)
- Parameter: Kunci berupa teks (contoh: MONARCHY)
- Enkripsi/dekripsi berdasarkan posisi dalam matriks

### 4. Hill Cipher
- Menggunakan matriks 2×2 untuk enkripsi
- Parameter: 4 angka untuk matriks [[a,b],[c,d]]
- Determinan matriks harus koprima dengan 26

### 5. Enigma Cipher (Versi Sederhana)
- Menggunakan 3 rotor yang berputar
- Parameter: Posisi awal 3 rotor (0-25)
- Simulasi mesin Enigma yang disederhanakan

## Cara Menggunakan

### 1. Setup
Letakkan ketiga file (index.html, styles.css, crypto.js) dalam satu folder yang sama.

### 2. Menjalankan Program
- Buka file `index.html` di browser (Chrome, Firefox, Edge, dll)
- Tidak perlu web server, bisa langsung dibuka dari file lokal

### 3. Langkah Penggunaan
1. **Pilih Algoritma** - Klik salah satu tombol cipher (Vigenere, Affine, Playfair, Hill, Enigma)
2. **Masukkan Parameter** - Isi kunci/parameter sesuai cipher yang dipilih
3. **Input Teks** - Ketik teks yang ingin diproses di textarea
4. **Enkripsi/Dekripsi** - Klik tombol 🔒 Enkripsi atau 🔓 Dekripsi
5. **Lihat Hasil** - Hasil akan muncul di bagian bawah

### 4. Menggunakan Fitur Profil
1. **Membuka Profil** - Klik tombol "Profil" di pojok kanan atas
2. **Melihat Informasi** - Modal profil akan menampilkan:
   - Nama lengkap
   - NIM
   - Program Studi
   - Universitas
   - Email
   - Link social media (jika sudah diisi)
3. **Mengedit Profil** - Klik tombol "✏️ Edit Profil"
4. **Mengisi Data** - Isi form dengan data Anda:
   - Nama lengkap (wajib)
   - NIM (wajib)
   - Program Studi (wajib)
   - Universitas (wajib)
   - Email (wajib)
   - GitHub URL (opsional)
   - LinkedIn URL (opsional)
   - Instagram URL (opsional)
5. **Menyimpan** - Klik tombol "💾 Simpan"
6. **Data Tersimpan** - Data akan tersimpan di browser dan tetap ada saat dibuka lagi

## Contoh Penggunaan

### Vigenere Cipher
- Kunci: `SECRET`
- Plaintext: `HELLO`
- Ciphertext: `ZINCS`

### Affine Cipher
- a: `5`, b: `8`
- Plaintext: `HELLO`
- Ciphertext: `RCLLA`

### Playfair Cipher
- Kunci: `MONARCHY`
- Plaintext: `HELLO`
- Ciphertext: `GATLMZ` (dengan padding X)

### Hill Cipher
- Matriks: `6,24,1,13` → [[6,24],[1,13]]
- Plaintext: `HELLO` → `HELLOX` (dengan padding)
- Ciphertext: Hasil dari perkalian matriks

### Enigma Cipher
- Rotor 1: `0`, Rotor 2: `0`, Rotor 3: `0`
- Plaintext: `HELLO`
- Ciphertext: Hasil rotasi rotor

## Fitur Program

✅ **5 Algoritma Cipher Klasik**
- Vigenere (26 huruf alfabet)
- Affine
- Playfair (26 huruf alfabet)
- Hill (matriks 2×2)
- Enigma (3 rotor)

✅ **Antarmuka User-Friendly**
- Design modern dengan dark theme
- Animasi smooth dan responsive
- Input validation dan error handling
- Hasil tampil real-time

✅ **Fitur Profil Pembuat**
- Tombol profil di header
- Modal profil dengan informasi lengkap
- Edit profil dengan form yang mudah
- Data tersimpan di localStorage (persistent)
- Link ke social media (GitHub, LinkedIn, Instagram)

✅ **Kode Terstruktur**
- JavaScript modular dan terorganisir
- Fungsi-fungsi terpisah untuk setiap cipher
- Dokumentasi kode yang jelas
- CSS variables untuk easy customization

## Teknologi yang Digunakan
- **HTML5** - Struktur halaman
- **CSS3** - Styling dan animasi
- **JavaScript (ES6)** - Logika cipher dan interaksi
- **Google Fonts** - JetBrains Mono & Crimson Text

## Screenshot Antarmuka
Program menampilkan:
- Header dengan judul "CRYPTOGRAPHY LAB" dan tombol Profil
- Pemilihan cipher dengan 5 tombol
- Form input parameter sesuai cipher
- Textarea untuk input teks
- Tombol Enkripsi dan Dekripsi
- Area hasil dengan highlighting
- Modal profil dengan informasi pembuat
- Form edit profil yang lengkap

## Fitur Profil Detail

### Informasi yang Ditampilkan:
- **Avatar** - Icon profil dengan animasi pulse
- **Nama Lengkap** - Nama pembuat program
- **Status** - "Mahasiswa Kriptografi"
- **NIM** - Nomor Induk Mahasiswa
- **Program Studi** - Jurusan kuliah
- **Universitas** - Nama universitas
- **Email** - Email kontak
- **Social Media** - Link ke GitHub, LinkedIn, Instagram

### Keunggulan Fitur Profil:
- ✅ **Persistent Storage** - Data tersimpan di localStorage browser
- ✅ **Easy Edit** - Form edit yang user-friendly
- ✅ **Validation** - Input validation untuk email dan URL
- ✅ **Responsive** - Tampilan optimal di semua ukuran layar
- ✅ **Animated** - Modal dengan animasi smooth
- ✅ **Professional** - Design yang clean dan modern

## Catatan Penting
1. Program hanya memproses huruf A-Z (case insensitive)
2. Karakter non-alfabet akan dihapus otomatis
3. Untuk Playfair: huruf J digabung dengan I
4. Untuk Hill & Playfair: panjang teks harus genap
5. Untuk Affine: kunci a harus koprima dengan 26

## Validasi Input
Program melakukan validasi:
- Kunci tidak boleh kosong
- Parameter numerik harus valid
- Matriks Hill harus memiliki determinan koprima dengan 26
- Panjang teks untuk cipher tertentu

## Error Handling
- Menampilkan pesan error yang jelas
- Tidak crash saat input tidak valid
- Guidance untuk perbaikan input

## Browser Support
✅ Chrome (Recommended)
✅ Firefox
✅ Edge
✅ Safari
✅ Opera

## Lisensi & Credits
Tugas Kriptografi Klasik Web Based
Semester Genap 2025/2026

---
Dibuat dengan ❤️ menggunakan vanilla JavaScript

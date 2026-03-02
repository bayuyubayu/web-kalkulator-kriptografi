# Panduan Lengkap Fitur Profil

## Gambaran Umum
Fitur profil memungkinkan Anda untuk menyimpan dan menampilkan informasi identitas pembuat program. Data yang disimpan akan tetap ada meskipun browser ditutup dan dibuka kembali.

## Cara Mengakses Fitur Profil

### 1. Membuka Modal Profil
- Klik tombol **"Profil"** yang terletak di pojok kanan atas header
- Icon user (👤) akan muncul di sebelah teks
- Modal profil akan muncul dengan animasi smooth

### 2. Informasi yang Ditampilkan

#### Header Profil:
- **Avatar Animasi**: Circle dengan gradient merah yang memiliki efek pulse
- **Nama Lengkap**: Ditampilkan dengan font besar dan elegan
- **Status**: "Mahasiswa Kriptografi"

#### Informasi Pribadi:
```
NIM          : 12345678
Program Studi: Teknik Informatika
Universitas  : Universitas Example
Email        : email@example.com
```

#### Tentang Project:
Deskripsi singkat tentang tujuan pembuatan program dan algoritma yang diimplementasikan.

#### Kontak:
- Link GitHub (jika sudah diisi)
- Link LinkedIn (jika sudah diisi)
- Link Instagram (jika sudah diisi)

## Cara Mengedit Profil

### 1. Membuka Form Edit
- Dari modal profil, klik tombol **"✏️ Edit Profil"** di bagian bawah
- Modal profil akan tertutup
- Form edit akan terbuka

### 2. Mengisi Form

#### Field Wajib (Required):
- **Nama Lengkap**: Nama lengkap Anda
- **NIM**: Nomor Induk Mahasiswa
- **Program Studi**: Contoh: Teknik Informatika, Sistem Informasi, dll
- **Universitas**: Nama universitas lengkap
- **Email**: Email aktif Anda

#### Field Opsional:
- **GitHub URL**: https://github.com/username
- **LinkedIn URL**: https://linkedin.com/in/username
- **Instagram URL**: https://instagram.com/username

### 3. Menyimpan Data
- Klik tombol **"💾 Simpan"** untuk menyimpan perubahan
- Atau klik **"❌ Batal"** untuk membatalkan
- Alert konfirmasi akan muncul: "✅ Profil berhasil disimpan!"

### 4. Menutup Modal
- Klik tombol **X** di pojok kanan atas
- Atau klik di luar area modal (background gelap)

## Teknologi Penyimpanan

### LocalStorage
Data profil disimpan menggunakan **localStorage** browser:
- Data tersimpan secara permanen di browser
- Tidak akan hilang saat browser ditutup
- Bersifat lokal (hanya di komputer Anda)
- Tidak dikirim ke server

### Format Penyimpanan
Data disimpan dalam format JSON:
```javascript
{
  "name": "Nama Lengkap",
  "nim": "12345678",
  "prodi": "Teknik Informatika",
  "univ": "Universitas Example",
  "email": "email@example.com",
  "github": "https://github.com/username",
  "linkedin": "https://linkedin.com/in/username",
  "instagram": "https://instagram.com/username"
}
```

## Tips Penggunaan

### ✅ Do's (Lakukan):
1. Isi semua field wajib dengan data yang benar
2. Gunakan email yang valid dan aktif
3. Format URL social media dengan benar (sertakan https://)
4. Update profil jika ada perubahan data
5. Simpan perubahan setelah mengedit

### ❌ Don'ts (Jangan):
1. Jangan mengosongkan field wajib
2. Jangan gunakan format URL yang salah
3. Jangan gunakan email palsu
4. Jangan tutup modal tanpa menyimpan jika ada perubahan

## Validasi Input

### Validasi Otomatis:
- **Email**: Harus format email yang valid (mengandung @)
- **URL**: Harus format URL yang valid (dimulai dengan http:// atau https://)
- **Required Fields**: Tidak boleh kosong

### Pesan Error:
Browser akan menampilkan pesan error bawaan jika:
- Field wajib kosong
- Format email salah
- Format URL salah

## Troubleshooting

### Data Tidak Tersimpan?
**Penyebab**: Browser dalam mode private/incognito
**Solusi**: Gunakan browser normal (bukan mode private)

### Social Media Link Tidak Muncul?
**Penyebab**: Field URL kosong atau format salah
**Solusi**: 
1. Buka Edit Profil
2. Isi URL dengan format lengkap (https://...)
3. Simpan kembali

### Profil Kembali ke Default?
**Penyebab**: localStorage browser dibersihkan
**Solusi**: 
1. Isi ulang data profil
2. Jangan clear cache/cookies jika tidak perlu

### Modal Tidak Menutup?
**Solusi**:
1. Coba klik tombol X
2. Klik di area luar modal (background gelap)
3. Tekan tombol ESC di keyboard
4. Refresh halaman jika perlu

## Keamanan & Privacy

### Data Anda Aman:
- ✅ Data hanya disimpan di browser Anda sendiri
- ✅ Tidak dikirim ke server manapun
- ✅ Tidak bisa diakses oleh orang lain
- ✅ Tidak ada tracking atau analytics

### Privacy:
- Data profil bersifat lokal
- Hanya Anda yang bisa melihat dan mengedit
- Tidak tersimpan di cloud atau database online

## Fitur Tambahan

### Responsive Design:
- Tampilan optimal di desktop
- Tampilan optimal di tablet
- Tampilan optimal di mobile

### Animasi:
- Fade in/out saat modal dibuka/ditutup
- Slide up animation
- Pulse animation pada avatar
- Hover effects pada tombol

### Accessibility:
- Keyboard navigation support
- Focus indicators yang jelas
- Semantic HTML
- ARIA labels (future improvement)

## Contoh Pengisian

### Contoh Data Lengkap:
```
Nama Lengkap : Ahmad Rizki Pratama
NIM          : 202012345678
Program Studi: Teknik Informatika
Universitas  : Universitas Diponegoro
Email        : ahmad.rizki@students.undip.ac.id
GitHub       : https://github.com/ahmadrizki
LinkedIn     : https://linkedin.com/in/ahmadrizkipratama
Instagram    : https://instagram.com/ahmadrizki_
```

## Update Future (Rencana)

### Fitur yang Bisa Ditambahkan:
- [ ] Upload foto profil custom
- [ ] Export profil ke PDF
- [ ] Import/export data profil
- [ ] Multiple profiles support
- [ ] Dark/light theme toggle
- [ ] Language selection (ID/EN)
- [ ] QR code untuk social media
- [ ] Print profil function

## Bantuan & Support

### Jika Mengalami Masalah:
1. Cek console browser (F12) untuk error
2. Clear cache dan reload halaman
3. Pastikan JavaScript enabled
4. Update browser ke versi terbaru
5. Coba di browser lain

### Browser Recommended:
- ✅ Google Chrome (terbaru)
- ✅ Mozilla Firefox (terbaru)
- ✅ Microsoft Edge (terbaru)
- ✅ Safari (terbaru)

---

**Catatan**: Fitur profil ini dirancang untuk memudahkan identifikasi pembuat program dalam konteks tugas akademik. Pastikan mengisi data dengan benar dan jujur.

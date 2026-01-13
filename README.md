# CARBANS  
AI-Powered Carbon Credit System for Community Waste Banks

CARBANS adalah sebuah platform yang bertujuan mengukur, memverifikasi, dan memvisualisasikan dampak karbon dari aktivitas bank sampah berbasis komunitas. Proyek ini dikembangkan dalam konteks hackathon sebagai solusi awal (MVP) untuk menjawab tantangan kurangnya pengakuan dan transparansi terhadap kontribusi lingkungan yang dilakukan oleh bank sampah.

Selama ini, bank sampah berperan besar dalam mengurangi sampah yang berakhir di TPA, namun kontribusi tersebut belum pernah dihitung secara sistematis sebagai pengurangan emisi karbon. CARBANS hadir untuk menjembatani hal tersebut dengan pendekatan teknologi yang terukur dan dapat diaudit.

---

## Latar Belakang
Aktivitas bank sampah secara langsung berkontribusi pada pengurangan emisi karbon, terutama dari sampah plastik dan non-organik. Namun, terdapat beberapa permasalahan utama:
- Dampak karbon tidak pernah dihitung secara terstandar
- Tidak ada sistem verifikasi dan transparansi data
- Insentif ekonomi bagi pelaku masih sangat terbatas

Akibatnya, aksi iklim berbasis komunitas belum terintegrasi ke dalam sistem ekonomi dan pelaporan yang lebih luas.

---

## Solusi yang Ditawarkan
CARBANS mengusulkan sistem yang menggabungkan:
- Klasifikasi sampah berbasis AI untuk mengurangi human error
- Perhitungan dampak karbon berbasis data dan faktor emisi
- Pencatatan transaksi karbon secara transparan melalui blockchain
- Dashboard monitoring untuk kebutuhan audit, CSR, dan pemangku kepentingan

Dengan pendekatan ini, bank sampah tidak hanya menjadi pengelola sampah, tetapi juga aktor aksi iklim yang terverifikasi.

---

## Fitur Utama (MVP)
- Aplikasi mobile untuk petugas bank sampah (input setoran, foto sampah, riwayat)
- Sistem klasifikasi sampah berbasis AI (konsep)
- Perhitungan carbon reduction (kg CO₂e) berbasis jenis, berat, dan confidence AI
- Dashboard web untuk monitoring dan transparansi (UI only)
- Konsep ledger karbon berbasis blockchain (Polygon EVM)

---

## Konsep Scoring Karbon
Pengurangan emisi karbon dihitung menggunakan formula berikut:

Carbon Reduction (kg CO₂e)  
= Berat Sampah (kg) × Faktor Emisi × Confidence AI

Hasil pengurangan karbon kemudian dikonversi menjadi poin karbon menggunakan scaling factor (contoh: 1 kg CO₂e = 10 poin).

---

## Arsitektur Singkat
- Mobile App (Flutter) digunakan oleh petugas bank sampah
- Backend (FastAPI, Python) sebagai penghubung AI, scoring, dan blockchain
- Blockchain (Polygon EVM) sebagai ledger transparansi
- Web Dashboard (Next.js) untuk admin dan viewer (read-only)

---

## Tech Stack
Mobile App:
- Flutter
- Riverpod

Backend:
- FastAPI (Python)
- web3.py

AI:
- MobileNet / EfficientNet-lite (planned)

Blockchain:
- Polygon Amoy Testnet
- Solidity
- Foundry

Web Dashboard:
- Next.js
- shadcn/ui
- Recharts

---

## Role Pengguna
- Petugas: menggunakan mobile app untuk input setoran
- Viewer: mengakses dashboard web secara read-only
- Admin: mengelola user, bank sampah, konfigurasi scoring, dan audit (UI only)

---

## Status Pengembangan
Proyek ini berada pada tahap MVP (sekitar 50%):
- UI mobile dan web dashboard telah dibuat
- Arsitektur sistem dan konsep scoring telah didefinisikan
- Backend, AI, dan blockchain masih pada tahap perencanaan dan integrasi lanjutan

Semua data yang ditampilkan saat ini masih berupa data dummy untuk kebutuhan demonstrasi.

---

## Tim
Team Name: Dzone Smg  
Anggota:
- Mohammad Filal Waisabila 
- Vicky Hervian Pangestu
- Yusuf Abdullah

---

## Catatan
Repository ini dibuat untuk keperluan hackathon. Implementasi carbon credit yang sebenarnya memerlukan validasi regulator dan standar MRV yang lebih lanjut.

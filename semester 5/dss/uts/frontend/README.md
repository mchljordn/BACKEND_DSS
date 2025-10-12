# DSS Calculator Frontend

React frontend untuk Decision Support System API dengan metode SAW, WP, AHP, dan TOPSIS.

## 🚀 Quick Start

### 1. Setup (Hanya sekali)
```bash
# Jalankan setup.bat untuk install dependencies
setup.bat
```

### 2. Start Development Server
```bash
# Jalankan start.bat untuk memulai frontend
start.bat
```

Frontend akan berjalan di: `http://localhost:3000`

## 📋 Prerequisites

1. **Backend API harus berjalan** di `http://localhost:8000`
   ```bash
   # Di folder backend
   uvicorn main:app --reload
   ```

2. **Node.js** (v14 atau lebih baru)

## 🎯 Features

### ✨ Dynamic Input Management
- ➕ Tambah/hapus kriteria secara dinamis
- ➕ Tambah/hapus alternatif secara dinamis  
- ✅ Validasi total bobot kriteria (harus = 1.0)
- 🔄 Auto-sync nilai alternatif dengan jumlah kriteria

### 🧮 DSS Methods
- **SAW** - Simple Additive Weighting
- **WP** - Weighted Product  
- **AHP** - Analytic Hierarchy Process
- **TOPSIS** - Technique for Order Preference by Similarity

### 🎨 User Interface
- 📱 Responsive Bootstrap design
- 🌈 Gradient themes dan animations
- 📊 Real-time ranking visualization
- ⚡ Loading states dan error handling

## 📊 How to Use

### 1. Input Kriteria
- **Nama**: Nama kriteria (contoh: Harga, Kualitas)  
- **Bobot**: Bobot kriteria (0-1, total harus = 1.0)
- **Tipe**: 
  - `Benefit` = semakin besar semakin baik
  - `Cost` = semakin kecil semakin baik

### 2. Input Alternatif  
- **Nama**: Nama alternatif (contoh: Produk A, Produk B)
- **Nilai**: Nilai untuk setiap kriteria (angka)

### 3. Calculate
- Klik tombol metode individual (SAW, WP, AHP, TOPSIS)
- Atau klik **"Calculate All Methods"** untuk semua sekaligus

### 4. View Results
- Lihat ranking di panel kanan
- Setiap metode menampilkan urutan terbaik ke terburuk
- Score ditampilkan dengan 4 digit desimal

## 🔧 Technical Details

### Project Structure
```
frontend/
├── public/
│   └── index.html          # HTML template dengan Bootstrap CDN
├── src/
│   ├── App.js             # Main React component
│   ├── index.js           # React entry point
│   └── index.css          # Custom styles & animations  
├── package.json           # Dependencies & scripts
├── setup.bat             # One-time setup script
└── start.bat             # Development server script
```

### Dependencies
- **React 18** - UI framework
- **Axios** - HTTP client untuk API calls
- **Bootstrap 5** - CSS framework
- **Font Awesome** - Icons

### API Integration
- Base URL: `http://localhost:8000`
- Proxy configuration in `package.json`
- Error handling untuk network issues
- Loading states untuk better UX

## 🎨 UI/UX Features

### Visual Design
- 🌈 Gradient backgrounds dan cards
- 🎯 Modern card-based layout
- ⚡ Smooth transitions & hover effects
- 📱 Mobile-responsive design

### Interactive Elements  
- 🔄 Dynamic form management
- ✅ Real-time validation feedback
- 📊 Animated ranking displays
- 🎯 Color-coded results

### User Experience
- 🚀 One-click calculate all methods
- 📋 Clear input placeholders
- ⚠️ Error messages with icons
- 🔄 Loading spinners

## 🐛 Troubleshooting

### Common Issues

1. **"Error: Network Error"**
   - ✅ Pastikan backend API berjalan di port 8000
   - ✅ Check `uvicorn main:app --reload`

2. **"Total bobot harus = 1.000"**  
   - ✅ Adjust bobot kriteria hingga total = 1.0
   - ✅ Contoh: 0.3 + 0.4 + 0.3 = 1.0

3. **"Field required" error**
   - ✅ Pastikan semua field terisi
   - ✅ Nama kriteria/alternatif tidak boleh kosong

4. **Frontend tidak start**
   - ✅ Jalankan `setup.bat` dulu untuk install dependencies
   - ✅ Pastikan Node.js terinstall

## 📈 Example Data

### Sample Input:
```json
Kriteria:
- Harga: 0.3 (Cost)
- Kualitas: 0.4 (Benefit)  
- Garansi: 0.3 (Benefit)

Alternatif:
- Produk A: [100000, 8.5, 24]
- Produk B: [150000, 9.0, 12]
- Produk C: [120000, 7.5, 18]
```

## 🚀 Production Build

```bash
npm run build
```

Build files akan ada di folder `build/` dan siap untuk deployment.

---

**Dibuat dengan ❤️ menggunakan React + Bootstrap**
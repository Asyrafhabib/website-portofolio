# Retro Portfolio

Website portofolio bergaya retro terminal/synthwave dengan nuansa CRT, warna hijau hacker, magenta, dan cyan. Situs ini menyajikan profil kreatif, daftar proyek, dan informasi kontak dalam satu halaman interaktif.

## Tampilan

- Efek CRT lengkap dengan scanline, noise, vignette, dan flicker
- Latar grid tiga dimensi bergaya synthwave menggunakan Three.js
- Kursor terminal khusus dengan warna interaktif
- Animasi teks bertahap ala terminal
- Smooth scrolling dengan Lenis
- Parallax dan reveal proyek menggunakan GSAP ScrollTrigger
- Tata letak responsif untuk desktop dan perangkat mobile

## Struktur Proyek

```text
.
├── index.html       # Struktur konten dan pemuatan library
├── style.css        # Tema retro, efek CRT, dan responsive layout
├── js/
│   ├── app.js       # Smooth scroll, kursor, dan animasi GSAP
│   └── webgl.js     # Latar grid animasi Three.js
└── README.md
```

## Teknologi

- HTML5
- CSS3
- JavaScript
- [Three.js](https://threejs.org/)
- [GSAP](https://gsap.com/) dan ScrollTrigger
- [Lenis](https://github.com/darkroomengineering/lenis)
- [SplitType](https://github.com/lukePeavey/SplitType)
- Google Fonts: VT323 dan Press Start 2P

## Menjalankan Secara Lokal

Tidak diperlukan instalasi package. Karena proyek menggunakan JavaScript berbasis browser dan library CDN, cukup buka `index.html` melalui server lokal:

### Menggunakan Python

```powershell
python -m http.server 5500
```

Kemudian buka `http://localhost:5500`.

### Menggunakan VS Code

Pasang ekstensi **Live Server**, lalu klik **Go Live** pada VS Code.

## Kustomisasi

- Edit teks dan tautan pada `index.html`
- Ubah warna utama dan tampilan CRT pada `style.css`
- Sesuaikan animasi pada `js/app.js`
- Atur kamera, grid, dan interaksi latar pada `js/webgl.js`

Ganti alamat email pada `index.html`:

```html
<a href="mailto:hello@example.com">> hello@example.com_</a>
```

## Lisensi

Tidak ada lisensi khusus saat ini. Tambahkan file lisensi bila proyek ini ingin digunakan atau dikembangkan oleh publik.

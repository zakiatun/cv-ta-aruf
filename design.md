# Design System & UI Specification — D.Nova Portfolio

Dokumen ini mendefinisikan spesifikasi desain lengkap untuk website portofolio personal **D.Nova** (Product Designer). Desain ini mengusung gaya **Minimalist Editorial & Swiss-inspired Neo-Grotesk** dengan dominasi warna monokrom, tipografi berskala besar, ruang kosong (*whitespace*) yang lega, serta fotografi *grayscale* ber kontras tinggi.

---

## 1. Visual Identity & Aesthetic Direction
* **Gaya Visual:** Clean, Editorial, Monochrome Minimalism, High-Contrast.
* **Karakteristik Utama:**
  * Penggunaan fotografi potret hitam-putih (*grayscale*) yang menyatu dengan latar belakang terang.
  * Elemen dekoratif minimal (garis tipis, panah melengkung organik, ikon bintang 4-sudut, dan grid samar pada footer).
  * Kontras tajam antara latar belakang terang (`#F8F8F8`) dengan teks gelap (`#222222`) dan *accent card* putih (`#FFFFFF`).
  * Penggunaan *pill badges* dan tombol aksi berbentuk lingkaran dengan ikon panah diagonal (`↗`).

---

## 2. Color Palette

| Token | Hex Code | Usage |
| :--- | :--- | :--- |
| **Primary** | `#222222` | Teks utama (*headings*, *display text*), tombol aksi gelap, *active pills*, latar belakang *footer*, dan *promo banner*. |
| **Secondary** | `#7B7B7B` | Teks sekunder, *body copy*, label metrik, tanggal, deskripsi pengalaman, dan *vertical rail text*. |
| **Tertiary** | `#F8F8F8` | Latar belakang utama halaman (*page canvas*), *default pill badges*, dan *pre-footer CTA container*. |
| **White** | `#FFFFFF` | Latar belakang kartu (*cards* di About Me & Blogs), teks di atas warna Primary, dan tombol lingkaran di atas gambar. |
| **Border / Divider** | `#E5E5E5` | Garis pemisah tipis (*hairline divider*) antar daftar pengalaman (*Experiences*) dan *vertical rail line*. |

---

## 3. Typography

### Font Family
* **Primary Font:** `Aeonik` (atau `Aeonik TRIAL`).
  * *Klasifikasi:* Neo-Grotesk dengan kerangka geometris. Memiliki proporsi lebih lebar dari Grotesk standar namun garis lebih tipis dari Geometric Sans.
  * *Fallback:* `'Aeonik', 'Inter', 'Helvetica Neue', sans-serif`.

### Type Scale & Hierarchy
| Element | Size (Desktop) | Weight | Line Height | Letter Spacing | Color |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display (`Hello`)** | `140px – 180px` | Light / Regular (`300–400`) | `0.95` | `-0.04em` | `#222222` |
| **Section Heading (`H2`)** | `40px – 48px` | Regular (`400`) | `1.15` | `-0.02em` | `#222222` |
| **Card / Stat Metric (`120%`, `+200`)** | `44px – 56px` | Regular (`400`) | `1.1` | `-0.02em` | `#222222` |
| **Footer Email (`hello@dnova.com`)** | `36px – 44px` | Regular (`400`) | `1.1` | `-0.02em` | `#FFFFFF` |
| **Item Title (`H3` / Company Name)** | `20px – 22px` | Regular / Medium (`400–500`) | `1.3` | `-0.01em` | `#222222` |
| **Body Copy** | `14px – 15px` | Regular (`400`) | `1.6` | `0` | `#7B7B7B` |
| **Nav Links & CTA Links** | `13px – 14px` | Regular / Medium (`400–500`) | `1.2` | `0` | `#222222` |
| **Micro / Pill Badges** | `11px – 12px` | Medium (`500`) | `1.0` | `0.02em` | `#222222` / `#FFFFFF` |

---

## 4. Layout & Grid System
* **Max Container Width:** `1280px` (dengan padding horizontal `48px` – `64px` di desktop).
* **Section Spacing:** `100px – 140px` padding vertikal antar *section*.
* **Border Radius:**
  * *Cards & Thumbnails:* `12px – 16px`
  * *Promo Banner & Pre-footer Box:* `20px – 24px`
  * *Pill Badges & Buttons:* `9999px` (Full rounded)

---

## 5. Section-by-Section Blueprint

### 5.1. Navigation Bar (Header)
* **Layout:** Flex horizontal, tinggi `80px`, latar belakang transparan menyatu dengan `#F8F8F8`.
* **Kiri:** Logo monogram geometris hitam (`#222222`).
* **Kiri-Tengah:** Menu navigasi (`About Me`, `Portfolio`, `Services`, `Blog`) dengan jarak `32px`.
* **Kanan:** Link CTA `Book A Call ↗` dengan garis bawah (*underline*) tipis.

### 5.2. Hero Section
* **Layout:** 2 kolom asimetris di atas canvas `#F8F8F8` dengan *left vertical rail*.
* **Left Vertical Rail:** Teks vertikal diputar `-90deg`: `Product designer` di atas, garis vertikal tipis `#E5E5E5` di tengah, dan tahun `2024` di bawah.
* **Konten Kiri:**
  * *Top Stats Row:* Dua metrik berdampingan: `+200` (*Project completed*) dan `+50` (*Startup raised*).
  * *Main Display:* Teks raksasa `Hello` diikuti subteks `— It's D.Nova a design wizerd` di bawahnya.
  * *Bottom Indicator:* `Scroll down ↓` di pojok kiri bawah.
* **Konten Kanan:** Foto potret *close-up* desainer dalam *grayscale* beresolusi tinggi, *cutout* rapi tanpa kotak, menyatu langsung dengan latar belakang `#F8F8F8`.

### 5.3. About Me Section
* **Layout:** Grid 3 kolom asimetris.
* **Kolom 1 (Kiri):**
  * Heading `About Me`.
  * Paragraf perkenalan singkat (`#7B7B7B`).
  * Elemen dekoratif panah melengkung tipis bergaya *hand-drawn* di bagian bawah yang mengarah ke kanan atas.
* **Kolom 2 (Tengah — Highlight Card):**
  * Kartu vertikal putih (`#FFFFFF`), sudut membulat (`16px`), padding `24px`.
  * Ikon bola dunia (*globe*) di dalam lingkaran abu-abu terang.
  * Angka besar `120%` dengan deskripsi *"Average increase in client engagement in the first 6 months"*.
  * Foto potret *grayscale* di bagian bawah kartu dengan sudut membulat (`12px`).
* **Kolom 3 (Kanan):**
  * *Atas:* Foto potret persegi kecil (*grayscale*, rounded `12px`) dengan tombol lingkaran putih di tengah berisi panah `↗`.
  * *Bawah:* 2 poin pengalaman yang masing-masing diawali ikon lingkaran hitam (`#222222`) berisi simbol bintang 4-sudut putih (`✦`).

### 5.4. Experiences Section
* **Header:**
  * *Kiri:* Indikator titik `• Experiences` diikuti heading 2 baris `Explore My Design Journey`.
  * *Kanan:* Paragraf pengantar singkat + link bergaris bawah `Book A Call ↗`.
* **Interactive Experience List (Accordion):**
  * Setiap baris dipisahkan garis tipis `#E5E5E5` (`border-bottom`).
  * **Struktur Baris (Collapsed):**
    * *Kiri:* Nama Perusahaan & Kota (`Creative Minds, New York, USA`) + tanggal di bawahnya (`• February 2022 - Present`).
    * *Tengah:* Peran dan deskripsi singkat (`#7B7B7B`).
    * *Kanan:* 2 *pill tags* kategori (`UIUX`, `Branding`) berwarna abu-abu terang (`#EDEDED`, teks `#222222`).
  * **Struktur Baris (Expanded / Active — contoh: FutureTech, Berlin, Germany):**
    * *Pill tags* berubah warna menjadi hitam solid (`#222222`) dengan teks putih (`#FFFFFF`).
    * Area konten terbuka di bawah baris, menampilkan:
      * 3 *thumbnail* proyek berbentuk persegi membulat (`12px`) di sisi kiri.
      * Paragraf deskripsi pencapaian di sisi tengah-kanan.
      * Tombol lingkaran hitam besar (`#222222`, `48px x 48px`) dengan ikon panah putih `↗` di ujung kanan.

### 5.5. Promotional CTA Banner
* **Container:** Kotak penuh (*full-width* dalam container), sudut membulat (`20px`), tinggi `~320px`.
* **Background:** Foto gelap bernuansa *moody* (desainer/produk) dengan *dark overlay* (`rgba(20, 20, 20, 0.75)`).
* **Konten (Rata Tengah):**
  * Label kecil: `(Book Your Free Consultation Now!)`
  * Heading putih tebal: `Exclusive Winter Deal Days Get a Free Consultation!`
  * Subteks pendek putih/abu-abu terang.
  * Link CTA putih bergaris bawah: `Let's talk ↗`.

### 5.6. Portfolio Grid Section
* **Layout:** Grid 3 kolom dengan *gap* `24px`.
* **Project Card:**
  * *Thumbnail:* Rasio `4:3` atau `16:11`, sudut membulat (`16px`), menampilkan visual 3D minimalis/geometris.
  * *Hover State:* Overlay gelap tipis, muncul tombol lingkaran hitam (`#222222`) dengan panah putih `↗` di tengah, label kategori (`Website`) di pojok kiri bawah, dan URL (`halodigital.xyz`) di pojok kanan bawah.
  * *Meta di bawah gambar:* Judul proyek (`Halo Digital Agency website`) + label klien kecil (`For Squeeze`).
* **Bottom Link:** Rata tengah `Check out More → View More`.

### 5.7. Blogs Section (`Design Insights & Trends`)
* **Header (Rata Tengah):**
  * *Pill badge* putih/abu-abu terang: `• Blogs`.
  * Heading besar: `Design Insights & Trends`.
* **Layout:** Grid 3 kolom dengan *gap* `24px`.
* **Blog Card:**
  * Container putih (`#FFFFFF`), sudut membulat (`16px`), *subtle shadow* atau *clean flat*.
  * *Gambar:* Bagian atas kartu, sudut membulat.
  * *Konten (Padding `20px`):*
    * Baris meta: *Pill badge* hitam (`MARKETING`, uppercase, `10px`) + waktu baca (`5 min read`, `#7B7B7B`).
    * Judul artikel (`16px`, `#222222`, maks 2 baris).

### 5.8. Pre-Footer CTA
* **Container:** Latar belakang `#F3F3F3` / `#F8F8F8` dengan sudut membulat atas (`24px`), padding vertikal `80px`.
* **Konten (Rata Tengah):**
  * Heading: `Got a Vision? Let's Bring It to Life!`
  * Subteks: *"I'm always excited to collaborate on new and innovative projects. Whether you're starting from scratch or refining an existing idea"*
  * Link CTA bergaris bawah: `Book A Call ↗`.

### 5.9. Footer
* **Background:** Hitam solid (`#222222`) dengan tekstur garis grid kotak-kotak yang sangat samar (`rgba(255, 255, 255, 0.04)`).
* **Layout:** Flex horizontal (`justify-between`, `items-center`), padding vertikal `64px`.
* **Kiri:** Daftar link navigasi (`Home` dengan *active pill* abu-abu gelap `#333333`, diikuti `About Me`, `Portfolio`, `Services`, `Blog`).
* **Kanan:** Alamat email berukuran besar `hello@dnova.com` berwarna putih (`#FFFFFF`).

---

## 6. Interactive States & Micro-interactions
* **Links (`Book A Call ↗`, `Let's talk ↗`):** Saat di-*hover*, ikon panah `↗` bergeser halus `2px` ke kanan atas (`translate(2px, -2px)`).
* **Experience Accordion:** Transisi halus (`300ms ease-in-out`) saat membuka/menutup detail proyek, disertai perubahan warna *pill tags* dari abu-abu ke hitam solid.
* **Portfolio Cards:** Gambar melakukan *subtle zoom* (`scale(1.03)`) saat di-*hover* bersamaan dengan munculnya tombol lingkaran panah `↗` dan metadata overlay.
# Stamps Developer Assessment

Repositori ini berisi solusi untuk dua soal assessment.

## Soal 1: `foobar-prime.js`

Program JavaScript yang mencetak deret angka dari 100 secara menurun hingga 1.
Program ini memiliki aturan konversi sebagai berikut:
1. Menghilangkan seluruh bilangan prima.
2. Mengganti angka yang bisa dibagi dengan 3 dengan text `Foo`.
3. Mengganti angka yang bisa dibagi dengan 5 dengan text `Bar`.
4. Mengganti angka yang bisa dibagi dengan 3 dan 5 dengan text `FooBar`.
5. Selain ketentuan tersebut, cetak angka asli ke output.
6. Hasil akhir dicetak secara berbaris lurus memanjang ke samping (horizontal) dipisahkan oleh spasi.

### Cara Menjalankan
```bash
node foobar-prime.js
```

### Output Program
```text
Bar Foo 98 Foo Bar 94 Foo 92 91 FooBar 88 Foo 86 Bar Foo 82 Foo Bar Foo 77 76 FooBar 74 Foo Bar Foo 68 Foo Bar 64 Foo 62 FooBar 58 Foo 56 Bar Foo 52 Foo Bar 49 Foo 46 FooBar 44 Foo Bar Foo 38 Foo Bar 34 Foo 32 FooBar 28 Foo 26 Bar Foo 22 Foo Bar Foo 16 FooBar 14 Foo Bar Foo 8 Foo 4 1
```

---

## Soal 2: `weather.js`

Program JavaScript untuk mengambil ramalan cuaca (forecast) untuk Kota Jakarta menggunakan API dari OpenWeatherMap. Program mengambil dan mengelompokkan data berdasarkan tanggal agar menampilkan ramalan suhu untuk sekitar lima hingga enam hari berturut-turut dengan format tanggal spesifik.

### Cara Menjalankan
```bash
node weather.js
```

### Contoh Output Program
```text
Sun 08 Mar 2026: 29.04°C
Mon 09 Mar 2026: 25.64°C
Tue 10 Mar 2026: 24.83°C
Wed 11 Mar 2026: 26.31°C
Thu 12 Mar 2026: 26.15°C
Fri 13 Mar 2026: 26.27°C
```

> **Catatan:** Karena data diambil secara realtime, nilai temperatur (dan hari yang ditampilkan) dapat berubah bergantung pada waktu kapan skrip dijalankan.
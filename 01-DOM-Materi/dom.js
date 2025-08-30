// DEFINISI
// DOM (Document Object Model)
// Document = isi dari websitenya
// Object = sebuah nilai atau tipe data dalam JavaScript
// Model = representasi terhadap sesuatu
// DOM = antarmuka pemrograman berbasis object yg mempresentasikan dokumen web
// (Sandhika Galih) DOM adalah representasi elemen HTML pada dokumen menjadi sebuah object
// (mozila) DOM adalah antarmuka pemrograman untuk htmlyg mempresentasikan halaman web, sehingga program dapat berubah dan memanipulasi strukturnya

console.log(document);
// yg tersimpan di document adalah representasi dari elemen html kita


// DOM TERSIMPAN SEBAGAI POHON HIRARKI DOM (DOM TREE)
// anggap saja seperti node-node yg terbubung dengan tag html yg paling atas, kemudian dibawahnya ada node head dan body, lalu di dalam body dan head ada lagi tag-tag, dan seterusnya


// DOM membuat seluruh komponen dari halaman web dapat diakses & dimanipulasi
    // komponen yg dapat dimanipulasi :
    // - elemen html
    // - atributnya 
    // - text
    // - dll..
// DOM dapat dimanipulasi (dibuat, diubah, dihapus, menggunakan javasctipt)

// CONTOH DOM :
    // - saat ingin membuat status di fb, saat mengklik tempat untuk membuat status akan terbuka halaman yg besar lain, INI TERJADI KARENA ADA SCRIPT DI DOM YG MENGAKSES HALAMAN TERSEBUT
    // - contoh lain pada website penjualan online, seperti gambar yg bergerak otomatis, bulatan2 kecil yg di klik bisa membuka halaman baru, mengklik menu jg akan menampilkan halaman menu
    // - dll..

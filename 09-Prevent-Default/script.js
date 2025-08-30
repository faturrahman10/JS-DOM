

// PREVENT DEFAULT adalah sebuah method yg ada di dalam object event, yg tujuannya adalah untuk menghentikan aksi default yg dilakukan pada sebuah element 

// karena kita menggunakan a pada .close.. lalu a kita berikan href, maka otomatis defaultnya nanti a akan menuju ke halaman awal atau halaman itu sendiri, SEHINGGA TERLLIHAT SEPERTI TIDAK TERCLOSE saat tombol close di klik, padahal sebenarnya hilang sepersekian detik lalu kembali ke halaman awal, karena defaul dari a yg diberi href "", maka akan kembali ke halaman awal, sehingga terlihat tidak terclose

// oleh karena itu kadang saat membuat program kira kadang ingin agar DEFAULT DARI PROGRAM TIDAK DIJALANKAN
// DISINILAH KITA MENGGUNAKAN .preventDefault


const close = document.querySelectorAll(".close")

close.forEach(function(el) {
    el.addEventListener("click", function(event){
        event.target.parentElement.style.display = "none";
        event.preventDefault();
        // artinya setelah a(.close) di click, lalu parentElement nya hilang, maka cegah aksi default nya (disini yg dicegah aksi defaultnya adalah a(.close))
    });
});









const container = document.querySelector(".container");
const jumbo = document.querySelector(".jumbo");
const thumbs = document.querySelectorAll(".thumb");


container.addEventListener("click", function(event){

    // cek apakah yg di klik adalah thumb
    if (event.target.className == "thumb"){

        jumbo.src = event.target.src;
        // artinya : jika elemnet dengan class="thumb" di click, maka src yg berada di dalam jumbo(jumbo.src) akan diganti dengan src yg berada pada thumb(event.target)(event.target.src) yg di click

        jumbo.classList.add("fade");
        // artinya : kita menambahkan class="fade" pada jumbo, karena kita meletakkan animasi di class fade
        
        // masalahnya animasi hanya berjalan saat pertamakali dipanngil,,, karena saat mengklik thumb, class fade akan ditambahkan ke jumbo, maka jika thumb lain di klik, sebelumnya class fadenya sudah ada duluan, sehingga animation pada class fade tidak akan berjalan karena class fadenya sudah ada duluan
        // ANIMASINYA AKAN JALAN SAAT CLASSNYA PERTAMAKALI DIPANGGIL
        // oleh karena itu kita harus menghapus class fade, beberapa detik setelah classnya dipanggil, lalu memanggilnya kembali saat kita mengklik thumb yg lain

        setTimeout(function(){
            jumbo.classList.remove("fade");
        }, 500)
        // artinya : kita memberikan jeda 500ms/0.5s sebelum kita menghapus class fade

        // naah jika seperti ini, setelah thumb di click, maka class fade akan dipanggil masuk ke dalam judul, lalu setelah 0.5s, class fade akan dihapus dari dalam jumbo,,, begitu seterusnya saat mengklik thumb2 yg lain



        thumbs.forEach(function(thumb){
            // UNTUK MENGECEK APAKAH MEMILIKI CLASS ACTIVE, JIKA ADA HAPUS
            // if (thumb.classList.contains("active")){
            //     thumb.classList.remove("active");
            // }

            // MEMAKSA SEMUANYA BERUBAH MEMILIKI CLASS 
            thumb.className = "thumb";
            // artinya : semuanya dipaksa memiliki class="thumb" saja... jika memiliki class lain, hapus, hanya class="thumb" saja
        });

        event.target.classList.add("active");
        // artinya : saat thumb di click, maka akan ditambahkan class="active", yg dimana class active memiliki properti css yaitu opacity: 0.5;

        // nah jika seperti ini, setelah thumbnya di click maka akan ditambahkan class="active".... lalu jika kita mengclick thumb lain, maka semua thumb akan dipaksa hanya memiliki class="thumb".... lalu thumb lain yg baru2 di click akan ditambahkan class baru yaitu active.... begitu seterusnya saat kita mengclick thumb yg lain 



    }
});
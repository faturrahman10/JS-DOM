// DOM traversal atau penelusuran DOM

// Event Handling
// const close = document.querySelector(".close");
// const card = document.querySelector(".card");
// // catatan : karena menggunakan query selector, maka yg ditangkap hanyalah elemen yg pertama ditemui

// close.addEventListener("click", function(){
//     card.style.display = "none";
// });




// DOM TRAVERSAL
const close = document.querySelectorAll(".close");

// menggunakan for untuk menangkap tiap2 close yg akan diberi event
// for(let i = 0; i < close.length; i++){
//     close[i].addEventListener("click", function(event){

//         // close[i].parentElement.style.display = "none";
//         // artinya : ambil si close yg ke-i lalu telusuri siapa parentnya lalu beri display none pada parentnya

//         // cara lain
//         event.target.parentElement.style.display = "none";
//         // event : itu berisi informasi dari event2 yg sedang terjadi
//         // target : itu artinya siapa yg di target, disini kita menggunakan event click, berarti yg ditarget adalah yg di click

//     });
// }

// karena close berbentuk node list, dan nodelist bisa diberlakukan seperti array, maka kita bisa menggunakn cara ini untuk menamngkap tiap2 close yg akan diberi event
close.forEach(function(el) {
    el.addEventListener("click", function(event){
        event.target.parentElement.style.display = "none";
    });
});



// // mencoba dengan menggunakan 1 element saja | HANYA CONTOH
// const nama = document.querySelector(".nama");

// console.log(nama.parentElement);
// // artinya : akan menampilkan/menangkap parent dari .nama

// console.log(nama.parentNode)
// // artinya akan menampilkan/menangkap parent dari .nama

// // BEDANYA PENGGUNAAN NODE DAN ELEMENT ADA DI BAWAH :)

// console.log(nama.parentElement.parentElement);
// // artinya : akan menampilkan kakek dari .nama,, karena 2 kali parentnya ke atas

// console.log(nama.nextSibling);
// // artinya : ini yg ditangkap adalah node setelahnya, karena pada indeks.html setelah .nama kita enter 1 kali maka enter tersebut akan terbaca sebagai node, karena itu jika menggunakan method nextSibling, yg ditangkap adalah enternya

// console.log(nama.nextElementSibling);
// // artinya : ini yg ditangkap adalah siblingnya/elementnya bukan lagi nonenya, artinya dia akan menangkap element saudaranya yg setelah dia
// // CATATAN : JIKA BENAR2 INGIN MENGAMBIL ELEMENTNYA, MAKA LEBIH BAIK GUNAKAN .nextElementSibling

// console.log(nama.previousElementSibling);
// // artinya : akan menangkap element saudaranya yg sebelum dia





/*
DOM Event pada JS merepresentasikan sebuah kejadian yang terjadi di dalam DOM,... 
...kejadian tersebut bisa dilakukan oleh user seperti (mouse evernt, keyboard event, dll)... 
...ataupun dilakukan secara otomatis oleh API contoh (animasi selesai dijalankan, halaman selesai di load, dll)...
*/

// cara penerapan event
// atau cara "mendengarkan" event
/*
- menggunakan event handler
    - inline HTML attribut
        event handler bisa dibuat dengan menyimpan sebagai attribut HTML
    - element method
        event handler bisa dibuat dengan menyimpan sebagai METHOD

- addEventLIstener()
*/



// - Event Handler
// cara membuat event handler :

function ubahWarnaP2(){
    p2.style.backgroundColor = "lightblue";
}

function ubahWarnaP3(){
    p2.style.backgroundColor = "lightblue";
}
const p3 = document.querySelector(".p3");
// contoh event handler dengan menggunakan inline HTML attribut
// contoh : ketika klik paragraf 3 maka warna backgroundnya akan berubah
// <p class="p3" onclick="ubahWarnaP3()">paragraf 3</p>
// CATATAN : penggunaan cara seperti ini tidak disarankan

// contoh event handler dengan menggunakan element method
// contoh : ketika klik paragraf 2 maka warna backgroundnya akan berubah
const p2 = document.querySelector(".p2");
// namaElement.on<event>Nya = namaMethodnya;
p2.onclick = ubahWarnaP2;
// artinya : ketika p2 di click maka backgroundnya akan berubah



// - addEventListener()

// contoh kasus : saat paragraf 4 di click maka akan menambahkan list item baru
const p4 = document.querySelector("section#b p");

// cara menggunakan addEventListener()
// elementnya.addEventListener("<event> nya", hal yg dilakukan ketika eventnya dijalankan)
p4.addEventListener("click", function() {// kita bisa membuat function seperti contoh pada event handler, atau bisa membuat function ekspression

    // ambil parent
    const ul = document.querySelector("section#b ul");

    // buat element baru
    const li = document.createElement("li");

    // buat text untuk element baru
    const textLi = document.createTextNode("li baru");

    // masukkan/simpan text kedalam element baru
    li.appendChild(textLi);

    // masukkan/simpan element baru kedalam parent
    ul.appendChild(li);
});
// artinya : JS tolong carikan element p4 lalu ketika ketika ada event click lakukan penambahan element li


// PERBEDAAN EVENT HANDLER DAN addEventListener()
/*
- event handler adalah cara lama sedangkan addEventListener() cara baru

- saat memberikan lebih dari 1 perubahan pada element/event
    - jika menggunakan EVENT HANDLER perubahan terakhir yg dilakukan akan menimpa perubahan yg lama
    - jika menggunakan addEventListener() dia akan menambah perubahannya jika lebih dari 1
*/


// CONTOH memberikan lebih dari 1 perubahan

// - EVENT HANDLER
// const link = document.querySelector("section#a a");
// link.onclick = function(){
//     link.style.backgroundColor = "lightblue";
// }
// link.onclick = function(){
//     link.style.color = "red";
// }
// maka : event yg dijalankan hanya yg kedua karena akan menimpa event pertama

// - addEventListener()
const link = document.querySelector("section#a a");
link.onclick = function(){
    link.style.backgroundColor = "lightblue";
}
link.onclick = function(){
    link.style.color = "red";
}
// maka : kedua event akan dijalankan tidak saling menimpa

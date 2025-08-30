// DOM SELECTION METHOD
/*
    - getElementById() untuk memilih elemen berdasarkan id nya
        akan menghasilkan sebuah element

    - getElementsByTagName() untuk memilih elemen-elemen dengan tag nama tertentu
        akan menghasilkan HTMLColection

    - getElementsByClassName() untuk mencari elemen berdasarkan class nya
        akan menghasilkan HTMLColection

    - querySelector() untuk mencari elemen berdasarkan selectornya
        akan menghasilkan sebuah elemen

    - querySeletorAll() untuk mencari elemen berdasarkan selectornya
        akan menghasilkan nodeList
*/

// - document.getElementById() -> elements
const judul = document.getElementById("judul");
// artinya : js tolong carikan saya elemen yg idnya judul yg ada di dalam document
// tujuannya : agar kita dapat melakukan apapun terhadap judul itu

// contoh memanipulasi judulnya :
judul.style.color = "red";
// artinya : kita mengubah stylenya menggunakan JS, dan hasilnya akan memberikan inline css
judul.style.backgroundColor = "#ccc";
judul.innerHTML = "Fatur Rahman";
// artinya : mengubah tulisan di htmlnya

// - document.getElementsByTagName() -> HTMLColections
const p = document.getElementsByTagName("p");
// karena get elemetnya disimpat dalam bentuk seperti array maka jika ingin mengubah style nya maka kita jg harus memberikan indeks
// p[0].style.backgroundColor = "lightblue";
// p[1].style.backgroundColor = "lightblue";
// p[2].style.backgroundColor = "lightblue";
// p[3].style.backgroundColor = "lightblue";

// jika menggunakan looping
for (let i = 0; i < p.length; i++) {
    p[i].style.backgroundColor = "lightblue";
}

// walaupun HTMLColectionnya hanya 1, akan tetapi dibaca htmlColection
// jika elemetnya hanya 1 dan kita ingin membuatnya menjadi element, CARANYA :
const h1 = document.getElementsByTagName("h1"); // langsung menuliskan indeksnya disini
h1[0].style.fontSize = "50px";

// documet.getElementsByClassName -> HTMLColection
const p1 = document.getElementsByClassName("p1");
p1[0].innerHTML = "p ini diubah melalui Java Script";

// documemt.querySelector() -> element
const p4 = document.querySelector("#b p"); // yg di isikan didalam kurung adalah selector css nya
p4.style.color = "green";
p4.style.fontSize = "30px";

const li2 = document.querySelector("#b ul li:nth-child(2)");
li2.style.backgroundColor = "orange";

// CATATAN : walaupun kita menarget misal semua elemen p, tetapi karena querySelector hanya mengembalikan 1 elemen, maka yg akan ditangkap hanya elemen yg pertama ditemukan.

// document.querySelectorAll() -> node list
const pqSA = document.querySelectorAll("p");
// pqSA[0].style.color = "yellow";
// pqSA[1].style.color = "yellow";
// pqSA[2].style.color = "yellow";
// pqSA[3].style.color = "yellow";

// jika menggunakan looping
for (let i = 0; i < pqSA.length; i++) {
    pqSA[i].style.color = "yellow";
}

// UNTUK MEMILIH MANA YG TERBAIK :
/*
    - tergantung, jika elemen html memiliki class atau id ya gunakan getByClass() atau getById()
    - jika tidak ingin mengubah struktur html seperti tidak ingin menambahkan class atau id pada html ya gunakan querySelector() atau querySelectorAll() 
    - jika melihat dari performance, getById() dan getByTagName() adalah yg paling cepat dibandingkan 3 method yg lainnya
*/

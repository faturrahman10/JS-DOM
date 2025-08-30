// DOM MANIPULATION

// MANIPULASI NODE
/*
- document.createElement()

- document.createTextNode()

- node.appendChild()

- node.insertBefore()

- parentNode.removeChild()

- parentNode.replaceChild()

- dll ...
*/

// document.createElement()
    // untuk membuat element baru
const pBaru = document.createElement("p");



// document.createTexNode()
    // untuk membuat tulisan yg akan dimasukkan ke dalam node
const textPBaru = document.createTextNode("Paragraf Baru");



// node.appendChild()
    // untuk menyimpan tulisan ke element yg sudah kitab buat
pBaru.appendChild(textPBaru);
// artinya : JS tolong ambilkan element pBaru lalu tambahkan child didalamnya yaitu textPBaru



// node.insertBefore()
    // untuk menyimpan element pada akhir element parent
const sectionA = document.getElementById("a");
sectionA.appendChild(pBaru);
// artinya : JS tolong simpan pBaru kedalam sectionA, dimana nanti pBaru akan disimpan didalam tag section#a di html



// node.insertBefore()
    // untuk menyimpan element sebelum element yg ditentukan
// menggunakan cara yg sama di atas
const liBaru = document.createElement("li");
const textLiBaru = document.createTextNode("item baru");
liBaru.appendChild(textLiBaru);
/*
untuk menggunakan insert before kita harus mengetahui
1. element parentnya
2. element setelahnya

di contoh ini : 
ul adalah element parent nya
li ke-2 adalah elemtn setelah nya
*/
const ul = document.querySelector("section#b ul");
const li2 = document.querySelector("section#b ul li:nth-child(2)");

ul.insertBefore(liBaru, li2);
// artinya : panggil element parent nya lalu simpan liBaru sebelum li2



// parentNode.removeChild()
// untuk menghapus childe
/*
untuk melakukan remove kita harus mengetahui
1. element parentnya
2. element yg ingin dihapus

contoh kita ingin menghapus link di section#a :
*/
const link = document.getElementsByTagName("a")[0];
sectionA.removeChild(link);
// artinya : JS carikan saya sectionA lalu remove link didalamnya, link disini adalah tag <a>



// parentNode.replaceChild()
// untuk mengganti element yg sudah dibuat
/*
untuk melakukan .replaceChild() kita harus mengetahui :
1. parentnya
2. element yg ingin di replace 

disini kita akan mereplace "paragraf 4" menjadi <h2> :
*/
const sectionB = document.getElementById("b");
const p4 = document.querySelector("section#b p");

const h2Baru = document.createElement("h2");
const textH2Baru = document.createTextNode("judul baru");

h2Baru.appendChild(textH2Baru);

sectionB.replaceChild(h2Baru, p4);
// artinya : JS carikan saya section#b lalu replace/gantikan elemen p4 dengan element h2Baru


pBaru.style.backgroundColor = "lightgreen";
liBaru.style.backgroundColor = "lightgreen";
h2Baru.style.backgroundColor = "lightgreen";
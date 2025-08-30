// DOM MANIPULATION

// MANIPULASI ELEMENT
/*
- element.innerHTML
    untuk merubah isi dari tag yg sudah kita seleksi

- element.style.<property>
    untuk merubah style atau css dari css yg sudah diseleksi

- element.setAttribute()
    Attribute adalah hal yg menempel pada tag html
    untuk memanipulasi attribut atribut pada sebuah element, yg melekat pada elemen yg sudah kita seleksi

- element.classList
    untuk memanipulasi class

- dll .......
*/



// - element.innerHTML
// untuk merubah isi dari tag yg sudah kita seleksi
// const judul = document.getElementById("judul");
// judul.innerHTML = "<i>fatur rahman</i>";
// catatan : kita bisa mengganti tulisannya ataupun menambahkan tag didalamnya

// contoh lain :
// const sectionA = document.querySelector("section#a");
// sectionA.innerHTML = "Hello World";
// artinya : ini akan mengganti semua yg ada di section #a menjadi tulisan Hello World, apapun yg didalamnya akan diganti



// element.style.<propertyCSS>
// untuk merubah / menambahkan style atau css dari css yg sudah diseleksi
// const judul = document.querySelector("#judul");
// judul.style.color = "yellow";
// judul.style.backgroundColor = "lightblue";



// element.setAttribute()
/*
kita juga bisa memanipulasi Attribute dengan method lain seperti
- element.getAttribute()
- element.removeAttribute()
*/
// const judul = document.getElementsByTagName("h1")[0];
// menambahkan attribute baru
// judul.setAttribute("width", "400px");
// artinya : pada (tag h1 atau element judul) KITA MENAMBAHKAN ATTRIBUTE "width" yang isinya "400px" ..... cat : ATTRIBUTE INI HANYA SEBAGAI CONTOH 

// contoh lain :
// const a = document.querySelector("section#a a");
// a.setAttribute("id","link");
// artinya : pada (tag a atau element a) KITA MENAMBAHKAN ATTRIBUTE "id" yang isinya "link" ..... cat : ATTRIBUTE INI HANYA SEBAGAI CONTOH 

// element.getAttribute untuk mengetahui isi dari attribute
// a.getAttribute("href");
// artinya : ambilkan attribute di elemen a yg namanya href, maka akan dikembalikan isi dari attribute nya

// element.removeAttribute() untuk menghilangkan attribute
// a.removeAttribute("href");
// artinya panggilkan attribute href pada element a lalu hapus attribute tersebut



// element.classList untuk memanipulasi class
/*
- element.classList.add()
    untuk menambahkan class
- element.classList.remove()
    untuk menghapus class
- element.classList.toggle()
    jika suatu element belum mempunyai class maka class nya akan ditambahkan, jika class nya sudah ada  maka class nya akan dihapus
- element.classList.item()
    untuk mengetahui class tertentu dalam sebuah element
- element.classList.contoins()
    untuk mengetahui apakah dalam sebuah element mempunyai class tertentu
- element.classList.replace()
    untuk mengganti class yg ada dengan class yg baru
*/
const p2 = document.querySelector(".p2");

// menambahkan class baru
p2.classList.add("label");
// artinya menambahkan class baru yaitu label

// menghapus class
p2.classList.remove("label");
// artinya : menghapus class dengan nama label

// contoh classList.toggle()
p2.classList.toggle("label");
// artinya : pertama akan di cek jika didalam element p2 sudah ada class label, maka class tersebut akan dihapus, jika belum ada akan ditambahkan class label

// untuk mengetahui nama kelas pada sebuah elemnent
p2.classList.item(0);
// artinya : dia akan mencari class dengan urutan ke 0 atau class indeks ke-0

// mengetahui apakah dalam sebuah element mempunyai class tertentu
p2.classList.contains("p2");
// artinya : js bertanya apakan di element p2 ada class dengan nama p2, jika ada akan dikembalikan nilai true, jika tidak maka dikembalikan nilai false

// mengganti class yg ada dengan class yg baru
p2.classList.replace("p2", "paragraf-dua");
// artinya : kita mengganti class p2 menjadi class paragraf-dua 

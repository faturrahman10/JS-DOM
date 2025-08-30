// contoh kita akan menarget paragraf 4

// cara 1
// const p4 = document.getElementsByTagName("p");
// p4[3].style.bgcolor = "lightblue";

// cara 2
// const p4 = document.querySelectorAll("p");
// p4[3].style.bgcolor = "lightblue";

// cara 3 DENGAN MENGUBAH SCOPE DARI NODE ROOT NYA
const sectionB = document.getElementById("b");
// artinya : mengambil semua section/root di "id=b"

const p4 = sectionB.querySelector("p");
// artinya : kita mempersempit root pencariannya hanya di "id=b"
p4.style.color = "white";
p4.style.backgroundColor = "black";
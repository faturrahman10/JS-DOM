// const close = document.querySelectorAll(".close")

// close.forEach(function(el) {
//     el.addEventListener("click", function(event){
//         event.target.parentElement.style.display = "none";
//         event.preventDefault();
//         event.stopPropagation();
//     });
// });

// const cards = document.querySelectorAll(".card");

// cards.forEach(function(card) {
//     card.addEventListener("click", function(event){
//         alert("ini card");
//     })
// });


/////////////////////////////////////////////////////////////////////////


// codingan di atas kurang evektif, karena jika kita menambahkan card baru secara realtime atau langsung di browsernya, maka card yg baru tidak akan memiliki event, karena jika dilihat urutannya
    // awalnya kita mempunyai 4 card
    // lalu bertemu sctipt.js .. berjalanlah js nya (event yg ada di js)
    // lalu kita tambahkan card baru
// otomatis card baru ini tidak akan memiliki event karena script.js nya sudah dipanggil sebelum card barunya ditambahkan


const container = document.querySelector(".container");
container.addEventListener("click", function(event){
    // console.log(event.target);
    if(event.terget.className == "close"){
        event.target.parentElement.style.display = "none";
        event.preventDefault();
    }
});

// ARTINYA : 
// karena sifat dari event adalah bubbling atau mempengaruhi element pembungkusnya, maka lebih baik kita meletakkan eventnya di elemen pembungkusnya yg paling luar, disini adalah .container
// maka jika kita memberikan event pada containernya, eventnya nanti bisa tahu kita mengklik apa atau MEN.TARGET apa didalam containernya
// lalu bagaimana cara mengetahui kita sedang meng click tomboh yg mana..?? 
// misal di atas kita akan mengclick .close
// maka kita berikan saja pengkondisian 
// jika yg kita klik(e.target) punya nama class(.className) yaitu close (== "close")
// lalu kita ambil target kita tadi (e.target) dimana yg kita target di pengkondisian adalah ".close"
// lalu kita ambil parentnya (.parentElement) dimana parentnya disini adalah ".card"
// lalu kita ubah style nya yaitu kita beri display : none;


/*
DENGAN MELAKUKAN INI 
    1. AKAN JAUH LEBIH EVEKTIF KARENA KITA HANYA MENEMPELKAN 1 EVENT.. YAITU KEDALAM CONTAINER
    2. DENGAN BEGINI JS TIDAK PEDULI LAGI JIKA ADA PERUBAHAN DIDALAM HTML NYA, WALAUPUN PERUBAHANNYA INSTAN atau REALTIME atau LANGSUNG DIALAM HALAMAN WEBSITENYA

    karena yg dicek JS adalah containernya, bukan eventnya barunya
    maka otomatis jika ada element baru yg ditambahkan ke dalam containernya, event yg ada didalam container akan mempengaruhi elemen didalamnya, karena elemen baru tersebut dibungkus didalam container 
*/
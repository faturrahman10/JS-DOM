

// EVENT BUBLING, secara default jika kita memberikan event pada sebuah element, maka event tersebut akan berlaku pada element2 pembungkusnya juga.... bagaimana maksudnya ??

// contoh di bawah kita memberikan event pada .close dan kita juga memberikan event pada element pembungkus dari .close, MAKA JIKA .close di click, event yg berjalan duluan adalah event dari pembungkusnya, setelah event dari pembungkusnya selesai barulah event dari .close nya dijalankan,,, ini yg disebut "EVENT TERSEBUT BERLAKU PADA ELEMENT2 PEMBUNGKUSNYA"

// maka solusi agar event dari pembungkusnya tidak berjalan saat event close dijalankan adalah dengan menghentikan bubbling nya... DENGAN CARA MENAMBAHKAN METHOD .stopPropagation()


const close = document.querySelectorAll(".close")

close.forEach(function(el) {
    el.addEventListener("click", function(event){
        event.target.parentElement.style.display = "none";
        event.preventDefault();
        event.stopPropagation();
        // sekarang event dari close nya akan berjalan tanpa bubbling terjadi
    });
});

const cards = document.querySelectorAll(".card");

cards.forEach(function(card) {
    card.addEventListener("click", function(event){
        alert("ini card");
    })
});







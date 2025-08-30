function getPilihanKomputer() {
    const comp = Math.random();

    if (comp < 0.34) return "gajah";
    if (comp >= 0.34 && comp < 0.67) return "semut";
    return "orang";
}

function getHasil(comp, player) {
    if (player == comp) return "SERI !";
    if (player == "gajah") return (comp == "orang") ? "MENANG!" : "KALAH!";
    if (player == "orang") return (comp == "gajah") ? "KALAH!" : "MENANG!";
    if (player == "semut") return (comp == "orang") ? "KALAH!" : "MENANG!";
}

function putar() {
    const imgComputer = document.querySelector(".img-computer");
    const gambar = ["gajah", "semut", "orang"];
    let i = 0;
    const waktuMulai = new Date().getTime();
    setInterval(function () {
        if (new Date().getTime() - waktuMulai > 1000) {
            clearInterval;
            return;
        }
        imgComputer.setAttribute("src", "img/" + gambar[i++] + ".png");
        if (i == gambar.length) i = 0;

    }, 100);
}


// CARA KE-2
// CARA TANPA MENGGUNAKAN 3 EVENT
const pilihan = document.querySelectorAll("li img");
pilihan.forEach(function (pil) {
    pil.addEventListener("click", function () {
        // mengambil pilihan computer
        const pilihanComputer = getPilihanKomputer();
        // mengambil pilihan player
        const pilihanPlayer = pil.className;
        // CATATAN : karena kita perlu menangkap/mengambil (gajah, semut, dan orang)... lalu kebetulan nama class dari setiap pilihan kita adalah gajah, semut, dan orang... maka kita tangkap/ambil saja nama class nya dengan menggunakan .className, agar saat gambar gajah di click maka otomatis kita akan menangkap/mengambil nama classnya yaitu gajah, begitupun yg semut dan orang

        const hasil = getHasil(pilihanComputer, pilihanPlayer);

        putar();

        setTimeout(function () {
            const imgComputer = document.querySelector(".img-computer");
            imgComputer.setAttribute("src", "img/" + pilihanComputer + ".png");
            // ARTINYA : img pada komputer akan berubah secara random.. kebetulan nama dari img yg digunakan adalah gajah, semut, dan orang makanya kita menggunakan pilihanComputer sebagai nama img nya.. agar tampilan imgnya juga nanti akan random sesuai dengan pilihanComputer

            const info = document.querySelector(".info");
            info.innerHTML = hasil;

            // getScore();
            let sPlayer = 0;
            let sKomputer = 0;
            if (hasil == 'SERI!') sPlayer = sPlayer, sKomputer = sKomputer;
            if (hasil == 'MENANG!') sPlayer = sPlayer + 1;
            if (hasil == 'KALAH!') sKomputer = sKomputer + 1;
            const scoreK = document.querySelector('.c');
            scoreK.innerHTML = "Comp : " + sKomputer;
            const scoreP = document.querySelector('.p');
            scoreP.innerHTML = "Player : " + sPlayer;
        }, 1000);

    })
});





// CARA PERTAMA
// const pGajah = document.querySelector(".gajah");
// pGajah.addEventListener("click",function(){
//     // mengambil pilihan computer
//     const pilihanComputer = getPilihanKomputer();
//     // mengambil pilihan player
//     const pilihanPlayer = pGajah.className;
//     // CATATAN : karena kita perlu menangkap/mengambil (gajah, semut, dan orang)... lalu kebetulan nama class dari setiap pilihan kita adalah gajah, semut, dan orang... maka kita tangkap/ambil saja nama class nya dengan menggunakan .className, agar saat gambar gajah di click maka otomatis kita akan menangkap/mengambil nama classnya yaitu gajah, begitupun yg semut dan orang

//     const hasil = getHasil(pilihanComputer, pilihanPlayer);


//     const imgComputer = document.querySelector(".img-computer");
//     imgComputer.setAttribute("src", "img/" + pilihanComputer + ".png");
//     // ARTINYA : img pada komputer akan berubah secara random.. kebetulan nama dari img yg digunakan adalah gajah, semut, dan orang makanya kita menggunakan pilihanComputer sebagai nama img nya.. agar tampilan imgnya juga nanti akan random sesuai dengan pilihanComputer

//     const info = document.querySelector(".info");
//     info.innerHTML = hasil;
// });


// const pOrang = document.querySelector(".orang");
// pOrang.addEventListener("click",function(){
//     // mengambil pilihan computer
//     const pilihanComputer = getPilihanKomputer();
//     // mengambil pilihan player
//     const pilihanPlayer = pOrang.className;

//     const hasil = getHasil(pilihanComputer, pilihanPlayer);


//     const imgComputer = document.querySelector(".img-computer");
//     imgComputer.setAttribute("src", "img/" + pilihanComputer + ".png");

//     const info = document.querySelector(".info");
//     info.innerHTML = hasil;
// });


// const pSemut = document.querySelector(".semut");
// pSemut.addEventListener("click",function(){
//     // mengambil pilihan computer
//     const pilihanComputer = getPilihanKomputer();
//     // mengambil pilihan player
//     const pilihanPlayer = pSemut.className;

//     const hasil = getHasil(pilihanComputer, pilihanPlayer);


//     const imgComputer = document.querySelector(".img-computer");
//     imgComputer.setAttribute("src", "img/" + pilihanComputer + ".png");

//     const info = document.querySelector(".info");
//     info.innerHTML = hasil;
// });
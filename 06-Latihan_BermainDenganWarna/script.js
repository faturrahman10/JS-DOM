// TOMBOL UNTUK MENGUBAH WARNA BACKGROUND DAN MENGUBAH KEMBALI KE WARNA BACKGROUND SEBELUMNYA
const tUbahWarna = document.getElementById("tUbahWarna");

// const body = document.getElementsByTagName("body")[0];
// CATATAN : khusus untuk body, tidak perlu menggunakan selection karena bisa menggunakan 
// document.body

tUbahWarna.onclick = function(){
    // document.body.style.backgroundColor = "lightblue";
    // artinya : akan memberikan style kepada body ketika tUbahWarna di klik

    // document.body.setAttribute("class", "biru-muda")
    // artinya : akan memberikan class biru-muda pada body ketika tUbahWarna di klik sehingga akan menjalankan style yg menggunakan class biru-muda

    document.body.classList.toggle("biru-muda");
    // artinya : ketika tUbahWarna di klik, akan di cek jika memiliki class="biru-muda" maka classnya akan dihapus, tetapi jika tidak memiliki class tersebut, maka classnya akan ditambahkan
}




// MEMBUAT TOMBOL BARU TAPI DENGAN MEMANIPULASI NODE
const tAcakWarna = document.createElement("button");
const textTombol = document.createTextNode("Acak Warna");
tAcakWarna.appendChild(textTombol);
tAcakWarna.setAttribute("type", "button");
tUbahWarna.after(tAcakWarna);

tAcakWarna.addEventListener("click", function(){
    const r = Math.round(Math.random() * 255 + 1);
    // artinya variabel r akan menghasilkan bilangan random dari 1 - 255
    // lalu round digunakan untuk membulatkan hasil bilangan random, karena hasil bilangan randomnya bernilai desimal
        // ada 3 jenis pembulatan
            // - round
            // - floor -> nilainya akan dibulatkan ke bawah
            // - ceil -> nilainya akan dibulatkan ke bawah
    const g = Math.round(Math.random() * 255 + 1);
    const b = Math.round(Math.random() * 255 + 1);

    document.body.style.backgroundColor = "rgb("+ r +" , "+ g +" , "+ b +")"
    // CATATAN : kita tidak boleh langsung meletakkan variabel r didalam rgb karena itu string,, makanya kita menggunakan OPERATOR PLUS / KONKET / KONKATENASI  ( "+ ... +" )
});




// SLIDER UNTUK MENGATUR WARNA
const sMerah = document.querySelector("input[name=sMerah]");
const sHijau = document.querySelector("input[name=sHijau]");
const sBiru = document.querySelector("input[name=sBiru]");

// CATATAN : gunakan change, change akan jalan ketika elementnya digeser-geser menggunakan mouse, AKAN BERUBAH SAAT MOUSENYA KLIK DAN DIGESER LALU DILEPASKAN 
// CATATAN : lebih bagus juga menggunakan input, input akan berjalan setiap elementnya digeser menggunakan mouse, AKAN BERUBAH SETIAP RANGENYA DIGERAKKAN TANPA MELEPASKAN KLIK DARI MOUSE atau bisa dikatakan BERUBAH REALTIME
sMerah.addEventListener("input", function(){
    // .value digunakan untuk mengambil nilai didalam input, apapun itu baik renge, textfield, radio button, checkbox, dll....
    const r = sMerah.value;
    const g = sHijau.value;
    const b = sBiru.value;

    document.body.style.backgroundColor = "rgb("+ r +" , "+ g +" , "+ b +")"
});

sHijau.addEventListener("input", function(){
    // .value digunakan untuk mengambil nilai didalam input, apapun itu baik renge, textfield, radio button, checkbox, dll....
    const r = sMerah.value;
    const g = sHijau.value;
    const b = sBiru.value;

    document.body.style.backgroundColor = "rgb("+ r +" , "+ g +" , "+ b +")"
});

sBiru.addEventListener("input", function(){
    // .value digunakan untuk mengambil nilai didalam input, apapun itu baik renge, textfield, radio button, checkbox, dll....
    const r = sMerah.value;
    const g = sHijau.value;
    const b = sBiru.value;

    document.body.style.backgroundColor = "rgb("+ r +" , "+ g +" , "+ b +")"
});




// CURSOR BERGERAK, BACKGROUND BERUBAH
// CATATAN : mousemove, artinya ketika mouse bergerak
document.body.addEventListener("mousemove", function(event){

    // POSISI MOUSE
    // event.clientX;
    // CATATAN : clientX digunakan untuk mengetahui kordinat sumbu X.. DAN clientX harus menempel pada sebuah object
    // ARTINYA : kita akan mengetahui posisi kordinat sumbu x saat kusor digerakkan menggunakan mouse
    // console.log(event.clientX);

    // UKURAN BROUSER
    // console.log(window.innerWidth);
    // CATATAN : innerWidth digunakan untuk mengetahui lebar dari document

    // CATATAN : proses pembagian dan perkalian ini untuk MENGENERATE POSISI MOUSE PADA SUMBU X DAN Y DALAM RANGE 0-255
    xPos = Math.round((event.clientX / window.innerWidth) * 255);
    yPos = Math.round((event.clientY / window.innerHeight) * 255);

    document.body.style.backgroundColor = "rgb("+ xPos +", "+ yPos +", 100)";
})
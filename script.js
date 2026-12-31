console.log("Bu mesaj konsolda görünür");

let selamYazisi = document.querySelector("#selam");
let selamButonu = document.querySelector("#selam-buton");

selamButonu.addEventListener("click", function () {
    selamYazisi.textContent = "Merhaba! Hoş geldin!";
    selamButonu.textContent = "Teşekkürler";
});

let temaButonu = document.querySelector("#tema-buton");

temaButonu.addEventListener("click", function () {
    document.body.classList.toggle("karanlik");
    if (document.body.classList.contains("karanlik")) {
        temaButonu.textContent = "Açık mod";
    } else {
        temaButonu.textContent = "Karanlık mod";
    }    
});

let form = document.querySelector("#iletisim-form");
let formMesaj = document.querySelector("#form-mesaj");

form.addEventListener("submit", function (event) {
    event.preventDefault();
    let ad = document.querySelector("#ad").value;
    if (ad=== "") {
        formMesaj.textContent = "Lütfen adını yaz!";
    } else {
        formMesaj.textContent = "Teşekkürler " + ad + "! Mesajın alındı";
        form.reset();
    }
});
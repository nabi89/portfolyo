console.log("Bu mesaj konsolda görünür");

let selamYazisi = document.querySelector("#selam");
let selamButonu = document.querySelector("#selam-buton");

selamButonu.addEventListener("click", function () {
    selamYazisi.textContent = "Merhaba! Hoş geldin!";
    selamButonu.textContent = "Teşekkürler";
});

let temaButonu = document.querySelector("#tema-buton");

if (localStorage.getItem("tema") === "karanlik") {
    document.body.classList.add("karanlik");
    temaButonu.textContent = "Açık mod";
}

temaButonu.addEventListener("click", function () {
    document.body.classList.toggle("karanlik");
    if (document.body.classList.contains("karanlik")) {
        temaButonu.textContent = "Açık mod";
        localStorage.setItem("tema", "karanlik");
    } else {
        temaButonu.textContent = "Karanlık mod";
        localStorage.setItem("tema", "acik");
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

let beceriler = ["HTML", "CSS", "JavaScript", "Git", "GitHub", "VS Code" , "Flexbox"];
let beceriListesi = document.querySelector("#beceri-listesi");

for (let beceri of beceriler) {
    let li = document.createElement("li");
    li.textContent = beceri;
    beceriListesi.appendChild(li);
}
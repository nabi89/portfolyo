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
  if (ad === "") {
    formMesaj.textContent = "Lütfen adını yaz!";
  } else {
    formMesaj.textContent = "Teşekkürler " + ad + "! Mesajın alındı";
    form.reset();
  }
});

let beceriler = [
  "HTML",
  "CSS",
  "JavaScript",
  "Git",
  "GitHub",
  "VS Code",
  "Flexbox",
];
let beceriListesi = document.querySelector("#beceri-listesi");
function etiketOlustur(beceri) {
  let li = document.createElement("li");
  li.textContent = beceri;
  return li;
}

for (let beceri of beceriler) {
  beceriListesi.appendChild(etiketOlustur(beceri));
}

let projeler = [
  {
    baslik: "İlk Web Sayfam",
    aciklama: "HTML ile yaptığım ilk web sayfası.",
    link: "https://nabi89.github.io/ilk-sayfa/",
    buton: "Projeyi gör",
  },
  {
    baslik: "Portfolyo Sitem",
    aciklama: "HTML, CSS ve JavaScript ile yaptığım portfolyo sitesi.",
    link: "https://github.com/nabi89/portfolyo",
    buton: "Kodu gör",
  },
];

let projeListesi = document.querySelector("#proje-listesi");
function kartOlustur(proje) {
  let kart = document.createElement("div");
  kart.classList.add("proje-kart");
  kart.innerHTML = `
      <h3>${proje.baslik}</h3>
      <p>${proje.aciklama}</p>
      <a href="${proje.link}" target="_blank" class="buton">${proje.buton}</a>
      `;
  return kart;
}

for (let proje of projeler) {
  projeListesi.appendChild(kartOlustur(proje));
}

let githubKutusu = document.querySelector("#github-kutusu");

async function githubGetir() {
  let cevap = await fetch("https://api.github.com/users/nabi89");
  let veri = await cevap.json();
  githubKutusu.innerHTML = `
    <img src="${veri.avatar_url}" alt="GitHub fotoğrafım" class="github-foto">
  <div>
  <p><strong>${veri.name}</strong></p>
  <p>${veri.bio}</p>
  <p>GitHub'da <strong>${veri.public_repos}</strong> açık projem var.</p>
</div>
`;
}

githubGetir();

let repoListesi = document.querySelector("#repo-listesi");

async function repolariGetir() {
  let cevap = await fetch("https://api.github.com/users/nabi89/repos");
  let repolar = await cevap.json();
  for (let repo of repolar) {
    let li = document.createElement("li");
    li.innerHTML = `<a href="${repo.html_url}" target="_blank">${repo.name}</a>`;
    repoListesi.appendChild(li);
  } 
}

repolariGetir();
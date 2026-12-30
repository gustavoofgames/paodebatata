const parametros = new URLSearchParams(window.location.search);

const serie = parametros.get("name");
const site = parametros.get("site");
const qntddeps = parametros.get("eps")
const chaveprogresso = "progresso_" + serie;
const episodiosSalvos = JSON.parse(localStorage.getItem(chaveprogresso)) || [];
const title = document.getElementById("title");
const animeimg = parametros.get("imagem")
const imagemAnalise = new Image();
imagemAnalise.crossOrigin = "anonymous"
imagemAnalise.src = animeimg
imagemAnalise.onload = function () {
    const canvas = document.createElement("canvas");

    canvas.width = 1;
    canvas.height = 1;

    const contexto = canvas.getContext("2d");
    contexto.drawImage(imagemAnalise, 0, 0 , 1, 1);
    const pixels = contexto.getImageData(0, 0, 1, 1).data;
    const luminosidade = 
        (pixels[0] * 299 + pixels[1] * 587 + pixels[2] * 114) / 1000;

 console.log(
    "Episódios encontrados:",
    document.querySelectorAll(".episodio-container p").length
);

if (luminosidade > 128) {
    document.querySelectorAll(".episodio-container p").forEach(texto => {
        texto.style.color = "#222222";
    });
} else {
    document.querySelectorAll(".episodio-container p").forEach(texto => {
        texto.style.color = "#ffffff"
    });
}
};
const listaeps = document.getElementById("listaeps")

const barraprogresso = document.getElementById("progresso")
console.log("barra encontrada", barraprogresso);
console.log("pagina atual",  window.location.href);

let confetesAtivados = false;

function atualizarProgresso() {
  atualizarProgresso();
  if (porcentagem === 100 && !confetesAtivados) {}
    criarConfetes();
    confetesAtivados = true;
    console.log("Porcentagem:", porcentagem, "Confetes:", confetesAtivados);
}

function criarConfetes() {
    for (let i = 0; i < 100; i++) {
    const confete = document.createElement("div");

    confete.classList.add("confete");

    confete.style.left = Math.random() * 100 + "vw";

    const RED = Math.floor(Math.random() * 255);
    const GREEN = Math.floor(Math.random() * 255);
    const BLUE = Math.floor(Math.random() * 255);

    confete.style.backgroundColor
        confete.style.backgroundColor = `rgb(${RED}, ${GREEN}, ${BLUE})`;

    document.body.appendChild(confete);
    };
};

for (let i = 1; i <= qntddeps; i++) {
    const container = document.createElement("div");
    container.classList.add("episodio-container");

    const episodio = document.createElement("div");
    episodio.classList.add("episodio");
    if (episodiosSalvos.includes(i)) {
        episodio.classList.add("assistido");
    }
    episodio.style.backgroundImage = `url("${animeimg}")`;
    episodio.addEventListener("click", function() {
        episodio.classList.toggle("assistido");

        if (episodio.classList.contains("assistido")) {
            episodiosSalvos.push(i);
        } else {
            const indice = episodiosSalvos.indexOf(i);
            episodiosSalvos.splice(indice, 1);
        }
        localStorage.setItem(chaveprogresso, JSON.stringify(episodiosSalvos));

        const total = qntddeps;
        const assistidos = document.querySelectorAll(".episodio.assistido").length;

        const porcentagem = (assistidos / total) * 100;

        barraprogresso.style.width = porcentagem + "%";

        atualizarProgresso();

        console.log("barra de progresso aplicada", barraprogresso.style.width)
        document.getElementById("porcentagem").textContent =
            Math.round(porcentagem) + "% concluído";

    });

    const nomeepisodio = document.createElement("p");
    nomeepisodio.textContent = "Episodio " + i;

    container.appendChild(episodio);
    container.appendChild(nomeepisodio);

    listaeps.appendChild(container);
}

 const total = Number(qntddeps);
    const assistidos = episodiosSalvos.length;

    const porcentagem = (assistidos / total) * 100;

    barraprogresso.style.width = (porcentagem) + "%";

    document.getElementById("porcentagem").textContent =
        Math.round(porcentagem) + "% concluído";

document.getElementById("animeimg").src = animeimg

console.log("imagem" , animeimg)
console.log("elemento da imagem:", document.getElementById("animeimg"))
console.log("Quantidade de episódios:", qntddeps);


title.textContent = serie;
console.log(window.location.search);

// botão assistir
document.getElementById("assistir").addEventListener("click", function() {
    if(site) {
        window.open(site, "_blank");
    } else {
        alert("Nenhum link foi cadastrado!!!!!!!!!!! CORNO MANSO!!!!!")
    }
})

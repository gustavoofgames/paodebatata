const nome = document.getElementById("nome");
const url = document.getElementById("url");
const eps = document.getElementById("eps");
const site = document.getElementById("site");

const lista = document.getElementById("lista");
const adicionar = document.getElementById("adicionar");

let animesSalvos = JSON.parse(localStorage.getItem("animes")) || [];;

function criarcard(anime) {
    const card = document.createElement("div")
    card.classList.add("card");
    const informacoes = document.createElement("div");
    informacoes.classList.add("informacoes-card");

    const remover = document.createElement("button");
    remover.textContent = "Remover";

    card.dataset.nome = anime.nome;
    card.dataset.imagem = anime.imagem;
    card.dataset.eps = anime.eps;
    card.dataset.site = anime.site;

    const imagem = document.createElement("img");
    imagem.src = anime.imagem;

    const name = document.createElement("name");
    name.textContent = anime.nome;

    const episodios = document.createElement("name");
    episodios.textContent = anime.eps + " episódios";

    informacoes.appendChild(name);
    informacoes.appendChild(episodios);
    informacoes.appendChild(remover);

    remover.addEventListener("click", function(event) {
        event.stopPropagation();
        animesSalvos = animesSalvos.filter(function(item) {
            return item !== anime;
        });
    
        localStorage.setItem("animes", JSON.stringify(animesSalvos));

        localStorage.removeItem("progresso_" + anime.nome);

        card.remove();
    });

    

     card.appendChild(imagem);
     card.appendChild(informacoes);

    lista.appendChild(card);

    card.addEventListener("click", function() {
        window.location.href = "anime.html?name=" + encodeURIComponent(card.dataset.nome) +
        "&imagem=" + encodeURIComponent(card.dataset.imagem) +
        "&eps=" + encodeURIComponent(card.dataset.eps) + 
        "&site=" + encodeURIComponent(card.dataset.site);


});

}

adicionar.addEventListener("click", function () {
    const novoAnime = {
        nome: nome.value,
        imagem: url.value,
        eps: eps.value,
        site: site.value
    };

    
    animesSalvos.push(novoAnime);

    localStorage.setItem("animes", JSON.stringify(animesSalvos));

    criarcard(novoAnime);

   });

   animesSalvos.forEach(function(anime){
    criarcard(anime);
   });
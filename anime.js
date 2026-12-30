const parâmetros = novo URLSearchParams(Janela.localização.procurador);

const série = parâmetros.Pégar("nome");
const site = parâmetros.Pégar("site");
const qntddeps = parâmetros.Pégar("eps")
const chaveprogresso = "progresso_" + série;
const episodiosSalvos = JSON.analisador(armamento local.item de destino(chaveprogresso)) || [];
const título = documento.obterElementoPorId("título");
const animeimg = parâmetros.Pégar("imagem")
const imagemAnalisar = novo Imagem();
imagemAnalisar.origem cruzada = "anônimo"
imagemAnalisar.fonte = animeimg
imagemAnalisar.carregar = diversidade () {
    const tela = documento.criarElemento("tela");

    tela.largura = 1;
    tela.alta = 1;

    const contexto = tela.obterContexto("2d");
    contexto.imagem de Desenhar(imagemAnalisar, 0, 0 , 1, 1);
    const pixels = contexto.obterDadosImagem(0, 0, 1, 1).dados;
    const luminosidade = 
        (pixels[0] * 299 + pixels[1] * 587 + pixels[2] * 114) / 1000;

 console.registro(
    "Episódios encontrados:",
    documento.consultaSelectorAll(".episodio-container p").Comprimento
);

se (luminosidade > 128) {
    documento.consultaSelectorAll(".episodio-container p").parágrafo cada cantarolar(texto => {
        texto.estilo.cor = "#222222";
    });
} outro {
    documento.consultaSelectorAll(".episodio-container p").parágrafo cada cantarolar(texto => {
        texto.estilo.cor = "#ffffff"
    });
}
};
const listaeps = documento.obterElementoPorId("listaeps")

const barraprogresso = documento.obterElementoPorId("progresso")
console.registro("barra contada", barraprogresso);
console.registro("pagina atual",  Janela.localização.href);

dêixar confetesAtivados = falso;

diversidade atualizarProgresso() {
}

diversidade chorarConfetes() {
    parágrafo (dêixar i = 0; i < 100; i++) {
    const confete = documento.criarElemento("div");

    confete.lista de aulas.adicionário("confete");

    confete.estilo.escarada = Matemática.aleatório() * 100 + "vw";

    const VERMELHO = Matemática.chão(Matemática.aleatório() * 255);
    const VERDE = Matemática.chão(Matemática.aleatório() * 255);
    const AZUL = Matemática.chão(Matemática.aleatório() * 255);

    confete.estilo.cor de fundo
        confete.estilo.cor de fundo = `rgb(${VERMELHO}, ${VERDE}, ${AZUL})`;

    documento.corpo.anexarCriança(confete);
    };
};

parágrafo (dêixar i = 1; i <= qntddeps; i++) {
    const destino = documento.criarElemento("div");
    destino.lista de aulas.adicionário("contêiner de episódio");

    const episódio = documento.criarElemento("div");
    episódio.lista de aulas.adicionário("episódio");
    se (episodiosSalvos.inclusão(i)) {
        episódio.lista de aulas.adicionário("assistido");
    }
    episódio.estilo.imagem de fundo = `url("${animeimg}")`;
    episódio.addEventListener("camarilha", diversidade() {
        episódio.lista de aulas.alternar("assistido");

        se (episódio.lista de aulas.contém("assistido")) {
            episodiosSalvos.empurrar(i);
        } outro {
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

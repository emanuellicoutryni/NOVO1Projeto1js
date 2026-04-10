let filmes = [];

/* DOCUMENT: Representa a sua página HTML inteira. É o "mestre" que permite 
   ao JavaScript acessar qualquer botão, input ou texto que você criou no HTML.
*/

document.getElementById("btnCadastrar")
    .addEventListener("click", cadastrarFilme);

document.getElementById("btnFiltrarClassificacao")
    .addEventListener("click", filtrarClassificacao);

document.getElementById("btnFiltrarAno")
    .addEventListener("click", filtrarAno);

function cadastrarFilme() {
    /* GETELEMENTBYID: É o comando que busca um elemento específico no seu HTML 
       através do nome (ID) que você deu a ele.
       
       VALUE: Pega o conteúdo que está dentro do campo. Sem ele, você pegaria o 
       campo inteiro; com ele, você pega só o que o usuário escreveu.
    */
    let titulo = document.getElementById("titulo").value;
    let ano = document.getElementById("ano").value;
    let classificacao = document.getElementById("classificacao").value;

    if (titulo === "" || ano === "" || classificacao === "") {
        alert("Preencha todos os campos!!!");
        return;
    }

    let filme = {
        titulo: titulo,
        ano: Number(ano),
        classificacao: classificacao
    };

    filmes.push(filme);
    limparCampos();
    exibirFilmes(filmes);
}

function exibirFilmes(lista) {
    /* JOIN: Pega todos os itens da sua lista (array) e os "cola" uns nos outros, 
       transformando em um texto único. Aqui usamos o ("<br>") para que, 
       ao colar, ele coloque uma quebra de linha entre os filmes.
    */
    let texto = lista.map(f =>
        `${f.titulo} (${f.ano}) - classificacao: ${f.classificacao}`
    ).join("<br>");
    
    document.getElementById("listarFilmes").innerHTML = texto;
}

function filtrarClassificacao() {
    let filtro = document.getElementById("filtroClassificacao").value;
    
    /* FILTER: Funciona como uma peneira. Ele olha para a lista original e separa 
       apenas os filmes que batem com o que você digitou.
       
       DIFERENCIE (Lógica): No seu código, o filter serve para "diferenciar" o 
       que deve aparecer na tela do que deve ficar guardado no banco de dados.
    */
    let resultado = filmes.filter(f => f.classificacao === filtro);
    exibirFilmes(resultado);
}

function filtrarAno() {
    let filtro = Number(document.getElementById("filtroAno").value);
    let resultado = filmes.filter(f => f.ano === filtro);
    exibirFilmes(resultado);
}

function limparCampos() {
    document.getElementById("titulo").value = "";
    document.getElementById("ano").value = "";
    document.getElementById("classificacao").value = "";
}
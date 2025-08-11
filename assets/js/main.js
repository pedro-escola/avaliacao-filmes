
searchParams = new URLSearchParams(window.location.search)

function pesquisarFilmes() {
    let nomeFilme = document.getElementById("filmeNome");
    let generoFilme = document.getElementById("filmeGenero");
    let duracaoMinFilme = document.getElementById("filmeDuracaoMin");
    let duracaoMaxFilme = document.getElementById("filmeDuracaoMax");

    window.location.href = "pesquisaFilme.html?nome="+nomeFilme.value+"&genero="+generoFilme.value;
}

function filmesPorSearchParams() {
    for (const [key, value] of searchParams.entries()) {
        alert(key + " = " + value)
    }
}
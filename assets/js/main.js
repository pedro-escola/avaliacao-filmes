
searchParams = new URLSearchParams(window.location.href)

function pesquisarFilmes() {
    let nomeFilme = document.getElementById("filmeNome");
    let generoFilme = document.getElementById("filmeGenero");
    let duracaoMinFilme = document.getElementById("filmeDuracaoMin");
    let duracaoMaxFilme = document.getElementById("filmeDuracaoMax");

    window.location.href = "pesquisaFilme.html?gte=2";
    
    searchParams.append("nome", nomeFilme.value)
}

function filmesPorSearchParams() {
    searchParams.set("test", 2)
    for (const [key, value] of searchParams.entries()) {
        alert(key)
    }
    alert(searchParams.values())
}
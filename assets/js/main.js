
searchParams = new URLSearchParams(window.location.search)

function getParamsFromObject(obj) {
    if (typeof obj != "object") { return }

    curVal = 1
    str = ""
    for (let key in obj) {
        let value = obj[key]

        if (value == "") { value = null }

        if (value == null) { continue }

        if (curVal == 1) {
            str += `?${key}=${value}`
        } else {
            str += `&${key}=${value}`
        }

        curVal += 1
    }

    return str
}

function pesquisarFilmes() {
    let nomeFilme = document.getElementById("filmeNome");
    let generoFilme = document.getElementById("filmeGenero");
    let duracaoMinFilme = document.getElementById("filmeDuracaoMin");
    let duracaoMaxFilme = document.getElementById("filmeDuracaoMax");

    let obj = {
        nome: nomeFilme.value,
        genero: generoFilme.value,
        minDuracao: duracaoMinFilme.value,
        maxDuracao: duracaoMaxFilme.value
    }
    window.location.href = "pesquisaFilme.html" + getParamsFromObject(obj); //?nome="+nomeFilme.value+"&genero="+generoFilme.value;
}

function seperateHHMM(str) {
    let array = str.split(":")
    let newArray = []
    for (const [key, value] of array.entries()) {
        newArray[key] = Number(value)
    }
    return newArray
}

const data = {
    filmes: [
        {
            "nome": "Five Nights at Freddy's",
            "poster": "assets/img/fnaf.jpg",
            "sinopse": "No Freddy Fazbear's Pizza, robôs animados fazem a festa das crianças durante o dia. Quando chega a noite, eles se transformam em assassinos psicopatas.",
            "duracao": "01:50"
        },
        {
            "nome": "Five Nights at Freddy's 2!!!!",
            "poster": "assets/img/fnaf.jpg",
            "sinopse": "2",
            "duracao": "01:50"
        }
    ],
    usuarios: [
        {
            "nome": "josé",
            "reviews": [
                {
                    "filme": "Five Nights at Freddy's",
                    "nota": 7,
                    "review": "filme legal"
                }
            ]
        }
    ]
}

function stringContains(str, contains) { // nome não muito descritivo, nao sei oq colocar além disso
    if (str == "") str = null;
    if (contains == "") contains = null;

    return (
        (str != null && contains != null && str.toLowerCase().includes(contains.toLowerCase())) ||
        (str == null || contains == null)
    )
}

function filmesPorSearchParams() {
    let params = {}
    for (const [key, value] of searchParams.entries()) {
        params[key] = value
    }

    let htmlSTR = "<div class='resultadosPesquisa'>";
    for (const [key, filme] of data.filmes.entries()) {
        if (!stringContains(filme.nome, params.nome)) {
            continue
        }
        
        htmlSTR += `
            <section class="resultadoFilme">
                <img src="${filme.poster}" alt="Poster de ${filme.nome$}" height="256">

                <div>
                    <p href="filme.html" onclick="paginaFilme(${key})">${filme.nome}</p>
                    <p class="sinopseFilme">${filme.sinopse}</p>
                </div>
            </section>
        `
    }
    htmlSTR += "</div>"

    console.log(htmlSTR)
    document.body.innerHTML += htmlSTR
}

function paginaFilme(filme) {
    let obj = {
        "filme": filme+1
    }
    window.location.href = "filme.html" + getParamsFromObject(obj);
}

function mostrarFilme() {
    let params = {}
    for (const [key, value] of searchParams.entries()) {
        params[key] = value
    }

    if ((params.filme == undefined) || Number(params.filme) == undefined) {
        window.location.href = "index.html"
        return
    }

    let htmlSTR = ""
    let filme = data.filmes[Number(params.filme) - 1]
    
    htmlSTR += `
        <img src=${filme.poster} height="256" alt="Poster de${filme.nome}"> <p>${filme.nome}</p>
    `

    document.body.innerHTML += htmlSTR;
}
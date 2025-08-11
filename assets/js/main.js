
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
            "duracao": "01:50"
        },
        {
            "nome": "Five Nights at Freddy's 2!!!!",
            "poster": "assets/img/fnaf.jpg",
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

function filmesPorSearchParams() {
    let params = {}
    for (const [key, value] of searchParams.entries()) {
        params[key] = value
    }

    let htmlSTR = "";
    for (const filme of data.filmes.values()) {
        if (params.nome == null || !(filme.nome.toLowerCase().includes(params.nome.toLowerCase()))) {
            continue
        }
        
        htmlSTR += `<p>${filme.nome}</p>`
    }

    document.body.innerHTML += htmlSTR
}
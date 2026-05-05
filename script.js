const textarea = document.getElementById("add-texto")
const botaoadd = document.getElementById("botao-add")
const botaoremove = document.getElementById("botao-remove")
const botaoremovelast = document.getElementById("botao-remove-last")

let lista_nomes = ["Kawan", "fab", "whesley", "bronzato" ]

function renderizar(){
    const lista_pagina = document.getElementById("lista")
    lista_pagina.innerHTML = ""

    for(let item of lista_nomes){
        let elemento  = document.createElement('li')
        elemento.innerText = item
        lista_pagina.appendChild(elemento)
    }


    contarNomesGrandes()
}

function contarNomesGrandes(){
    let contador = 0

    for(let nome of lista_nomes){
        if(nome.length > 5){
            contador++
        }
    }

    console.log("Nomes com mais de 5 letras:", contador)
}

botaoadd.addEventListener('click', function() {
    const nome = textarea.value;

    if (nome.trim() !== "") {
        lista_nomes.push(nome);
        renderizar();
        
        textarea.value = '';
        textarea.focus();
    }
});

document.addEventListener("DOMContentLoaded", ()=>{
    renderizar()
})
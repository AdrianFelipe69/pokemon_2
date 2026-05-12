const btnBuscar = document.getElementById('btnBuscar');
const campoBusca = document.getElementById('campoBusca');
const resultadoArea = document.getElementById('resultado');
const msgErro = document.getElementById('msgErro');


function realizarBusca (){


    const nome = campoBusca.Value.toLocaleUpperCase().trim();


    if (nome === ""){
        alert("Por favor, digite um nome, seu bosta!");
        return;
    }


    const url = `https://pokeapi.co/api/v2/pokemon${nome}`;


    fetch(url)
    .then(Response =>{
        if(!Response.ok){
            throw new Error('pokémon inexistente');
        }
        return Response.json();
    })
    .then(data =>{
        msgErro.classList.add('d-none')
    })


    document.getElementById('pokeNone').textContent = data.name;
    document.getElementById('pokeId').textContent = data.id;
    document.getElementById('pokeAltura').textContent = data.heigth;
    document.getElementById('pokePeso').textContent = data.weidght;
    document.getElementById('pokeTipo').textContent = data.types[0].type.name;
    document.getElementById('pokeImg').scr = data.sprites.front_default;
}



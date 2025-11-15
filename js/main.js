const listaPokemon = document.querySelector("#listaPokemon");
const botonesHeader = document.querySelectorAll(".btn-header");
let URL = "https://pokeapi.co/api/v2/pokemon/";
let todosPokemon = [];

async function obtenerTodosPokemon() {
    try {
    const promesas = [];
    for (let i = 1; i <= 151; i++) {
    promesas.push(fetch(URL + i)
        .then((response) => response.json()));
}
todosPokemon = await Promise.all(promesas);
todosPokemon.sort((a, b) => a.id - b.id)
mostrarTodosPokemon();

} catch (error) {
   console.log("error al obtener los Pokemon") }
}

function mostrarTodosPokemon(){
    listaPokemon.innerHTML = "";
    todosPokemon.forEach(pokemon => mostrarPokemon(pokemon))
}

function mostrarPokemon(poke) {

    let tipos = poke.types.map((type) => `<p class="${type.type.name} tipo">${type.type.name}</p>`);
    tipos = tipos.join('');

    let pokeid = poke.id.toString();
    if (pokeid.length === 1) {
        pokeid = "00" + pokeid;
    } else if (pokeid.length === 2) {
        pokeid = "0" + pokeid;
    }

    const div = document.createElement("div");
    div.classList.add("pokemon");
    div.innerHTML = `
        <p class="pokemon-id-back">#${pokeid}</p>
        <div class="pokemon-imagen">
            <img src="${poke.sprites.other["official-artwork"].front_default}" alt="${poke.name}">
        </div>
        <div class="pokemon-info">
            <div class="nombre-contenedor">
                <p class="pokemon-id">#${pokeid}</p>
                <h2 class="pokemon-nombre">${poke.name}</h2>
            </div>
            <div class="pokemon-tipos">
                ${tipos}
            </div>
            <div class="pokemon-stats">
                <p class="stat">${poke.height / 10}m</p>
                <p class="stat">${poke.weight / 10}kg</p>
            </div>
        </div>
    `;
    listaPokemon.append(div);
}
obtenerTodosPokemon();

botonesHeader.forEach(boton => boton.addEventListener("click", (event) => {
    const botonid = event.currentTarget.id;

    listaPokemon.innerHTML = "";

    

                if (botonid === "ver-todos") {
                    mostrarTodosPokemon();
                } else {
const pokemonFiltrados = todosPokemon.filter(pokemon => {
    const tipos = pokemon.types.map(type => type.type.name);
    
        return tipos.some(tipo => tipo.includes(botonid));
    
});
    pokemonFiltrados.forEach(pokemon => mostrarPokemon(pokemon));
                } 
    
}));
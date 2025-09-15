const baseURL = 'https://pokeapi.co/api/v2/pokemon/charizard'; //url API de la cual obtendremos la información.

// Obtiene los elementos HTML, 'document' representación página web JS(el DOM). 'getElementById()' busca elemento específico HTML por ID.
const pokemonNameElement = document.getElementById('pokemon-name');
const pokemonImageElement = document.getElementById('pokemon-image');
const pokemonInfoElement = document.getElementById('pokemon-info');

fetch(baseURL) // 'fetch()' peticiones de red a la API para obtener los datos.
// then()' se ejecuta cuando la petición 'fetch()' responde. 'response' Objeto respuesta
.then(response => {
    
    if (!response.ok) {
        throw new Error('Error en la respuesta de la red');
    } // Comprueba si la respuesta de la red fue exitosa.
    
    return response.json(); // Convierte el objeto de respuesta a formato JSON
})
.then(data => {
    // 1. Actualización nombre del Pokémon.
    // 'textContent' recupera texto elemento HTML. 'data.name'propiedad 'name' objeto 'data' (ejem 'charizard').
    pokemonNameElement.textContent = data.name;

    // 2. Actualización imagen del Pokémon.
    // 'src' elemento <img> define ruta imagen.
    // 'data.sprites.front_default' accede ruta de la imagen Pokémon. 'alt' texto alternativo para la imagen
    pokemonImageElement.src = data.sprites.front_default;
    pokemonImageElement.alt = `Image of ${data.name}`;

    // 3. Actualizar características Pokémon (altura, peso y habilidad).
    // 'innerHTML = '' ' limpia el contenido de la lista para evitar que se dupliquen los datos.
    pokemonInfoElement.innerHTML = '';
    
    // Crea un nuevo elemento de lista (<li>) en el documento.
    const heightItem = document.createElement('li');
    // Asigna el texto al nuevo elemento de lista, mostrando la altura.
    // Se divide por 10 porque la API da la altura en decímetros, y esta operación la convierte a metros.
    heightItem.textContent = `Altura: ${data.height / 10} m`;
    // Añade el elemento de lista a la lista principal (el <ul> con el ID 'pokemon-info').
    pokemonInfoElement.appendChild(heightItem);

    const weightItem = document.createElement('li');
    // Se divide por 10 porque la API da el peso en hectogramos, y esta operación lo convierte a kilogramos.
    weightItem.textContent = `Peso: ${data.weight / 10} kg`;
    pokemonInfoElement.appendChild(weightItem);

    // Comprueba si el Pokémon tiene al menos una habilidad en el array de 'abilities'.
    if (data.abilities.length > 0) {
        const abilityItem = document.createElement('li');
        // Accede al nombre de la primera habilidad ('[0]').
        abilityItem.textContent = `Habilidad: ${data.abilities[0].ability.name}`;
        pokemonInfoElement.appendChild(abilityItem);
    }
})
// El método '.catch()' se ejecuta si alguna de las Promesas falla
.catch(error => {
    console.error('Hubo un problema con la operación de fetch:', error);
    pokemonNameElement.textContent = 'Error al cargar los datos';
});
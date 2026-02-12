export const renderPokemon = (pokemonObj) => {
    const ul = document.querySelector('#discovered-list');
    const li = document.createElement('li');
    ul.innerHTML = '';

    const nameHeading = document.createElement('h3');
    nameHeading.textContent = pokemonObj.name;

    const typesParagraph = document.createElement('p');
    typesParagraph.textContent = `Types: ${pokemonObj.types}`;

    const spriteImage = document.createElement('img');
    spriteImage.src = pokemonObj.sprite;
    spriteImage.alt = pokemonObj.name;

    li.append(spriteImage, nameHeading, typesParagraph);
    ul.appendChild(li);
}

export const renderError = (msg) => {
    const errorElement = document.querySelector('#error');
    errorElement.textContent = msg;
};

export const renderSuccess = (msg) => {
    const successElement = document.querySelector('#success');
    successElement.textContent = msg;
};
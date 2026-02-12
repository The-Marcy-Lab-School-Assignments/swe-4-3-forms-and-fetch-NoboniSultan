import { getRandomPokemon, postDiscoveredPokemon } from './fetch-helpers';
import { renderPokemon, renderError, renderSuccess } from './dom-helpers.js';

const getAndRenderPokemon = async () => {

  renderError('');
  renderSuccess('');

  const result = await getRandomPokemon();

  if (result.error) {
    renderError(result.error.message);
  } else {
    renderPokemon(result.data);
    renderSuccess(`${result.data.name} was discovered!`);
  }
};

getAndRenderPokemon();

const discoverButton = document.querySelector('#discover-button');
discoverButton.addEventListener('click', getAndRenderPokemon);

const form = document.querySelector('#pokemon-form');

form.addEventListener('submit', async (refresh) => {
  refresh.preventDefault();

  const formData = new FormData(target);
  const formValues = {
    name: formData.get('name'),
    types: formData.get('types'),
    isFavorite: form.querySelector('#isFavorite').checked
  };

  const result = await postDiscoveredPokemon(formValues);

  if (result.error) {
    renderError("Error: unable to capture Pokémon. Please try again later.");
  } else {
    renderSuccess(`${formValues.name} has been captured!`);
    renderError('');
    form.reset('');
  }
});
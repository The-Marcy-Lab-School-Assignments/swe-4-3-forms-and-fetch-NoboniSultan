export const getRandomPokemon = async () => {
    try {
        const randomId = Math.floor(Math.random() * 150) + 1;
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);

        if (!response.ok) {
            throw new Error(`Failed to fetch Pokémon: ${response.status}`);
        }

        const data = await response.json();

        const types = data.types.map(typeObj => typeObj.type.name).join(', ');
        const pokemonObj = {
            name: data.name,
            types: types,
            sprite: data.sprites.front_default
        };
        return { data: pokemonObj, error: null };

    } catch (error) {
        console.error('Error fetching Pokémon:', error);
        return { data: null, error: error };
    }
};

export const postDiscoveredPokemon = async (formData) => {
    try {
        const response = await fetch('https://formspree.io/f/xnjbjega', {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify(formData)
        });

        if (!response.ok) {
            throw new Error("Failed to submit form");
        }
        const data = await response.json();
        return { data: data, error: null };
    } catch (error) {
        console.error(error);
        return { data: null, error: error };
    }
}
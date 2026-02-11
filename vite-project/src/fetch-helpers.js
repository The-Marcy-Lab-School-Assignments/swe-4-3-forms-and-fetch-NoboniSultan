const getRandomPokemon = async () => {
    let rand = Math.ceil(Math.random() * 149);

    try {
        let res = await fetch(`https://pokeapi.co/api/v2/pokemon/${rand}`);
        if (!res.ok) {
            throw Error(`Fetch failed. ${res.status} ${res.statusText}`)
        }
        let data = await res.json();
        const name = data.name;
        const types = "";
        data.types.forEach(obj => console.log(types = types + ", " + obj.type.name, "loop"))
        types = types.toString();
        let pokeObj = {
            name: data.name,
            types: types,
            sprite: data.sprites.front_default
        }

    } catch (err) {
        console.log("error", err);
        return null;
    }
}
import type { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]): Promise<void> {
	const pokemonName = args[0];
	if (!pokemonName) {
		console.log("Usage: catch <pokemon-name>");
		return;
	}
	try {
		console.log(`Throwing a Pokeball at ${pokemonName}...`);
		const data = await state.pokeAPI.fetchPokemon(pokemonName);
		if(Math.random() < 1/ data.base_experience ) {
			console.log(`${pokemonName} escaped!`);
			return; 
		}
		console.log(`${data.name} was caught!`);
		state.pokemons[data.name] = {
			name: data.name,
			base_experience: data.base_experience,
			height: data.height,
			weight: data.weight,
			stats: data.stats.reduce((acc, stat) => {
				acc[stat.stat.name] = stat.base_stat;
				return acc;
			}, {} as Record<string, number>),
			types: data.types.map(t => t.type.name),
		};
	} catch (error) {
		console.error("Error catching Pokemon:", error);
	}

}
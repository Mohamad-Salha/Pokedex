import type { State } from "./state.js";

export async function commandPokedex(state: State) {
	if (Object.keys(state.pokemons).length === 0) {
		console.log("You haven't caught any Pokemon yet!");
		return;
	}
	console.log("Your Pokedex:");
	for (const pokemonName in state.pokemons) {
		console.log(`- ${pokemonName}`);
	}
}
import type { State } from "./state.js";

export async function commandInspect(state: State, ...args: string[]): Promise<void> {
	const pokemonName = args[0];
	if (!pokemonName) {
		console.log("Usage: inspect <pokemon-name>");
		return;
	}
	const pokemon = state.pokemons[pokemonName];
	if (!pokemon) {
		console.log("you have not caught that pokemon");
		return;
	}
	console.log(`Name: ${pokemon.name}`);
	console.log(`Height: ${pokemon.height}`);
	console.log(`Weight: ${pokemon.weight}`);
	console.log("Stats:");
	for (const statName in pokemon.stats) {
		console.log(`  -${statName}: ${pokemon.stats[statName]}`);
	}
	console.log("Types:");
	for (const type of pokemon.types) {
		console.log(`  - ${type}`);
	}
}
import type { State } from "./state.js";

export async function commandExplore(state: State , ...args: string[]): Promise<void> {
	const locationName = args[0];
	if (!locationName) {
		console.log("Usage: explore <location-name>");
		return;
	}
	const data = await state.pokeAPI.fetchLocation(locationName);
	console.log(`Exploring ${data.name}...`);
	console.log("Found Pokemon:");
	for (const area of data.pokemon_encounters) {
		console.log(`- ${area.pokemon.name}`);
	}

}
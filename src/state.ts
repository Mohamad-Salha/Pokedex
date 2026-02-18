import { createInterface, type Interface } from "readline";
import { getCommands } from "./command.js";
import { PokeAPI } from "./pokeapi.js";
import { Cache } from "./pokecache.js";

export type CLICommand = {
	name: string;
	description: string;
	callback: (state: State , ...args: string[]) => Promise<void>;
};

export type Pokemon = {
	name: string;
	base_experience: number;
	height : number;
	weight : number;
	stats : Record<string, number>;
	types : string[];
};

export type State = {
	commands: Record<string, CLICommand>;
	pokemons: Record<string, Pokemon>;
	rl: Interface;
	pokeAPI: PokeAPI;
	nextLocationsURL: string | null;
	prevLocationsURL: string | null;
};

export function initState(): State {
	const commands = getCommands();
	const rl = createInterface({
		input: process.stdin,
		output: process.stdout,
		prompt: "Pokedex > ",
	});

	// Create cache with 5 minute expiration (5 * 60 * 1000 ms)
	const cache = new Cache(5 * 60 * 1000);
	const pokeAPI = new PokeAPI(cache);

	return {
		commands,
		pokemons: {},
		rl,
		pokeAPI,
		nextLocationsURL: null,
		prevLocationsURL: null,
	};
}

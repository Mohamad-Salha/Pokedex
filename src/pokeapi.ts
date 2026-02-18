import { Cache } from "./pokecache.js";
import type { Pokemon } from "./state.js";

export type PokemonAPIResponse = {
	name: string;
	base_experience: number;
	height: number;
	weight: number;
	stats: Array<{
		base_stat: number;
		stat: { name: string };
	}>;
	types: Array<{
		type: { name: string };
	}>;
};

export class PokeAPI {
	private static readonly baseURL = "https://pokeapi.co/api/v2";
	#cache: Cache;

	constructor(cache: Cache) {
		this.#cache = cache;
	}

	async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
		const url = pageURL || `${PokeAPI.baseURL}/location-area`;

		// Check cache first
		const cached = this.#cache.get<ShallowLocations>(url);
		if (cached) {
			console.log("Using cached data for:", url);
			return cached;
		}

		// Not in cache, make network request
		console.log("Making network request to:", url);
		const response = await fetch(url);
		const data: ShallowLocations = await response.json();

		// Add to cache
		this.#cache.add(url, data);

		return data;
	}

	async fetchLocation(locationName: string): Promise<Location> {
		const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
		// Check cache first
		const cached = this.#cache.get<Location>(url);
		if (cached) {
			console.log("Using cached data for:", url);
			return cached;
		}

		// Not in cache, make network request
		const response = await fetch(url);
		const data: Location = await response.json();

		// Add to cache
		this.#cache.add(url, data);

		return data;
	}

	async fetchPokemon(pokemonName: string): Promise<PokemonAPIResponse> {
		const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
		// Check cache first
		const cached = this.#cache.get<PokemonAPIResponse>(url);
		if (cached) {
			console.log("Using cached data for:", url);
			return cached;
		}

		// Not in cache, make network request
		const response = await fetch(url);
		const data: PokemonAPIResponse = await response.json();

		// Add to cache
		this.#cache.add(url, data);

		return data;
	}
}

export type ShallowLocations = {
	count: number;
	next: string | null;
	previous: string | null;
	results: Array<{
		name: string;
		url: string;
	}>;
};

export type Location = {
	id: number;
	name: string;
	game_index: number;
	location: {
		name: string;
		url: string;
	};
	pokemon_encounters: Array<{
		pokemon: {
			name: string;
			url: string;
		};
	}>;
};
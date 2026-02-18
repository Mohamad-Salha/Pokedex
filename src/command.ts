import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMap } from "./command_map.js";
import { commandMapb } from "./command_mapb.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";
import type { CLICommand } from "./state.js";

export function getCommands(): Record<string, CLICommand> {
	return {
		help: {
			name: "help",
			description: "Displays a help message",
			callback: commandHelp,
		},
		exit: {
			name: "exit",
			description: "Exit the Pokedex",
			callback: commandExit,
		},
		map: {
			name: "map",
			description: "Displays the names of 20 location areas in the Pokemon world",
			callback: commandMap,
		},
		mapb: {
			name: "mapb",
			description: "Displays the previous 20 locations",
			callback: commandMapb,
		},
		explore : {
			name: "explore",
			description: "Displays the names of 20 location areas in the Pokemon world, and allows you to explore them one by one",
			callback: commandExplore,
		},
		catch: {
			name: "catch",
			description: "Catch a Pokemon by name",
			callback: commandCatch,
		},
		inspect: {
			name: "inspect",
			description: "Inspect a caught Pokemon by name",
			callback: commandInspect,
		},
		pokedex: {
			name: "pokedex",
			description: "Displays the names of all caught Pokemon",
			callback: commandPokedex,
		},
	};
}

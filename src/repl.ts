import type { State } from "./state.js";
import { initState } from "./state.js";

export function cleanInput(input: string): string[] {
	return input
		.trim()
		.toLowerCase()
		.split(/\s+/);
}

export function startREPL() {
	const state: State = initState();
	const { commands, rl } = state;

	rl.prompt();

	rl.on("line", async (line: string) => {
		const tokens = cleanInput(line);
		if (tokens.length > 0) {
			const commandName = tokens[0];

			const command = commands[commandName];
			if (command) {
				try {
					await command.callback(state , ...tokens.slice(1));
				} catch (error) {
					console.error("Error executing command:", error);
				}
			} else {
				console.log("Unknown command");
			}
		}
		rl.prompt();
	});
}
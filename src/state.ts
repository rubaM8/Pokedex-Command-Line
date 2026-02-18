import { getCommands } from "./command_registry.js";
import { createInterface, type Interface } from "readline";
import { PokeAPI, ShallowLocations } from "./pokeapi.js";
export type CLICommand = {
    name: string;
    description: string;
   callback: (state: State, ...args: string[]) => Promise<void>;
};

export interface Pokemon {
    name: string;
    base_experience: number;
height: number;
    weight: number;
    stats: {
        hp: number;
        attack: number;
        defense: number;
        special_attack: number;
        special_defense: number;
        speed: number;
    };
    types: string[];
}

export type State = {
    readline: Interface;
    commands: Record<string, CLICommand>;
    pokeAPI: PokeAPI;
    nextLocationsURL?: string;
    prevLocationsURL?: string;
    locations: string[];
    pokedex: Record<string, Pokemon>;
};

export function initState(): State {
    const readline = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "pokedex > ",
        terminal: true,
    });

    const commands = getCommands();
    return {
        readline: readline,
        commands: commands,
        pokeAPI: new PokeAPI(),
        locations: [],
        pokedex: {}
    };
}

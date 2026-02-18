
import type { State, Pokemon } from "./state.js";

export async function commandInspect(state: State, ...args: string[]): Promise<void> {
    if (args.length !== 1) {
        throw new Error("You must provide a Pokémon name");
    }

    const pokemonName = args[0];

    if (!state.pokedex[pokemonName]) {
        console.log("You have not caught that Pokémon.");
        return;
    }

    const pokemon: Pokemon = state.pokedex[pokemonName];

    console.log(`Name: ${pokemon.name}`);
    console.log(`Height: ${pokemon.height}`);
    console.log(`Weight: ${pokemon.weight}`);
    console.log("Stats:");
    console.log(`  - HP: ${pokemon.stats.hp}`);
    console.log(`  - Attack: ${pokemon.stats.attack}`);
    console.log(`  - Defense: ${pokemon.stats.defense}`);
    console.log(`  - Special Attack: ${pokemon.stats.special_attack}`);
    console.log(`  - Special Defense: ${pokemon.stats.special_defense}`);
    console.log(`  - Speed: ${pokemon.stats.speed}`);
    console.log("Types:");
    pokemon.types.forEach(type => console.log(`  - ${type}`));
}

import type { State, Pokemon } from "./state.js";
import type { ApiPokemon } from "./pokeapi.js";

export async function commandCatch(state: State, ...args: string[]): Promise<void> {
    if (args.length !== 1) {
        throw new Error("You must provide a Pokémon name");
    }

    const pokemonName = args[0];
    console.log(`Throwing a Pokeball at ${pokemonName}...`);

    try {
        const apiResponse: ApiPokemon = await state.pokeAPI.fetchPokemon(pokemonName);
        const catchChance = Math.random() * 100;
        const successThreshold = 100 - apiResponse.base_experience;

        if (catchChance <= successThreshold) {
            console.log(`${pokemonName} was caught!`);

const getBaseStat = (statName: string) =>
  apiResponse.stats.find((s: ApiPokemon["stats"][number]) => s.stat.name === statName)
    ?.base_stat ?? 0;



  const pokemon: Pokemon = {
  name: apiResponse.name,
  height: apiResponse.height,
  weight: apiResponse.weight,
  base_experience: apiResponse.base_experience,
  stats: {
    hp: getBaseStat("hp"),
    attack: getBaseStat("attack"),
    defense: getBaseStat("defense"),
    special_attack: getBaseStat("special-attack"),
    special_defense: getBaseStat("special-defense"),
    speed: getBaseStat("speed"),
  },
  types: apiResponse.types.map((t: any) => t.type.name),
};

            state.pokedex[pokemonName] = pokemon; // Add to Pokedex
        } else {
            console.log(`${pokemonName} escaped!`);
        }
    } catch (error) {
        console.error(`Failed to catch Pokémon: ${error}`);
    }
}

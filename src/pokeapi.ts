export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";

    constructor() {}

 async fetchPokemon(pokemonName: string): Promise<ApiPokemon> {
    const response = await fetch(`${PokeAPI.baseURL}/pokemon/${pokemonName}`);

    if (!response.ok) {
        throw new Error(`Failed to fetch Pokémon: ${response.statusText}`);
    }

    return response.json(); // Return the Pokémon data
}

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {

        const url = pageURL || `${PokeAPI.baseURL}/location-area?limit=20`;
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Failed to fetch locations: ${response.statusText}`);
        }

        return response.json(); // Return the JSON response as ShallowLocations
    }


    async fetchLocation(locationName: string): Promise<Location> {
        const response = await fetch(`${PokeAPI.baseURL}/location-area/${locationName}`);

        if (!response.ok) {
            throw new Error(`Failed to fetch location: ${response.statusText}`);
        }

        return response.json(); // Return the JSON response as Location
    }
}

export type ShallowLocations = {
    count: number;
    next?: string;
    previous?: string;
    results: Array<{
        name: string;
        url: string;
    }>;
};

export type ApiPokemon = {
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  stats: { base_stat: number; stat: { name: string } }[];
  types: { type: { name: string } }[];
};


export type Location = {
    id: number;
    name: string;
    areas: Array<{
        name: string;
        url: string;
    }>;

 pokemon_encounters: Array<{
    pokemon: {
      name: string;
      url: string;
    }
}>;

};

import type { State, Pokemon } from "./state.js";

export async function commandPokedex(state: State, ...args: string[]): Promise<void> {

      if (Object.keys(state.pokedex).length==0) {
        console.log("no Pokémon has been cought yet!");
        return;
    }

console.log("Your Pokedex:");
for(const i in state.pokedex){
    console.log(` -${state.pokedex[i].name}`);
}

}

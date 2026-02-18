import {type State} from "./state.js"
export async function commandHelp(state: State):Promise<void>{
console.log("Welcome to the Pokedex!");
console.log("Usage:");
for(const com in state.commands){
console.log(`${state.commands[com].name}: ${state.commands[com].description}`);
 }
}

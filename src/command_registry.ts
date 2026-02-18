import type { CLICommand } from "./state.js";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { mapCommand, mapBackCommand} from "./command_map.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exits the pokedex",
      callback: commandExit,
    },
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },

map: {
        name: "map",
        description: "Display 20 location areas in the Pokemon world.",
        callback: mapCommand,
    },
    mapb: {
        name: "mapb",
        description: "Display the previous set of location areas.",
        callback: mapBackCommand,
    },
    explore: {
      name: "explore <location_name>",
      description: "Explore a location",
      callback: commandExplore,
    },
     catch: {
      name: "catch <pokemon_name>",
      description: "catches a pokemon",
      callback: commandCatch,
    },
 inspect: {
      name: "inspect <pokemon_name>",
      description: "inspects info of a pokemon",
      callback: commandInspect,
    },
 pokedex: {
      name: "pokedex",
      description: "list all cought pokemons",
      callback: commandPokedex,
    },


  };
}

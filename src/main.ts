import { initState, type State } from "./state.js";
import {startREPL} from "./repl.js"
function main() {
const st:State=initState();
startREPL(st)
}

main();

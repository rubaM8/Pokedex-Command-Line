import type { State } from "./state.js";
export async function mapCommand(state: State): Promise<void> {
    try {
        const response = await state.pokeAPI.fetchLocations(state.nextLocationsURL);

        const locationNames = response.results.map(location => location.name);
        locationNames.forEach(location => console.log(location));

        state.nextLocationsURL = response.next; // For next locations
        state.prevLocationsURL = response.previous; // For previous locations
    } catch (error) {
        console.error("Error fetching locations:", error);
    }
}

export async function mapBackCommand(state: State): Promise<void> {
    try {
        if (!state.prevLocationsURL) {
            console.log("You're on the first page.");
            return; // No previous locations to display
        }

        const response = await state.pokeAPI.fetchLocations(state.prevLocationsURL);

        const locationNames = response.results.map(location => location.name);
        locationNames.forEach(location => console.log(location));

        state.nextLocationsURL = response.next; // For next locations
        state.prevLocationsURL = response.previous; // For previous locations
    } catch (error) {
        console.error("Error fetching previous locations:", error);
    }
}

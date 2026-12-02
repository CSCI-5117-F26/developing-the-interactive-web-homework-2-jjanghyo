import { getRequestEvent } from "$app/server";

export function load() {
    const event = getRequestEvent()
    const user = event.locals.user; // temp until we get auth...
}

import type {Client} from "discord.js";
import {load} from "../core/load.ts";
import type {Event} from "../core/types.ts";

export async function handleEvents(client: Client) {
    for (const event of await load<Event>("events")) {
        if (event.once) client.once(event.name, event.execute);
        else client.on(event.name, event.execute);
    }
}

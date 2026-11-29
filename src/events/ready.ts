import {Events} from "discord.js";
import {commands} from "../core/registry.ts";
import type {Event} from "../core/types.ts";

export default {
    name: Events.ClientReady,
    once: true,
    async execute(client) {
        await client.application.commands.set([...commands.values()].map((c) => c.data.toJSON()));
        console.log(`Logged in as ${client.user.tag}`);
    },
} satisfies Event<Events.ClientReady>;

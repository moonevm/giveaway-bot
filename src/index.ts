import {Client} from "discord.js";
import {requireEnv} from "./core/env.ts";
import {handleEvents} from "./handlers/handleEvents.ts";

const client = new Client({
    intents: [
        "GuildMembers",
        "DirectMessages",
        "GuildMessages",
        "Guilds"
    ]
})

await handleEvents(client)
await client.login(requireEnv("DISCORD_TOKEN"))

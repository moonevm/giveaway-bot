import {Events} from "discord.js";
import {buttons, commands, modals} from "../core/registry.ts";
import type {Event} from "../core/types.ts";

export default {
    name: Events.InteractionCreate,
    async execute(interaction) {
        if (interaction.isChatInputCommand()) await commands.get(interaction.commandName)?.execute(interaction);
        else if (interaction.isButton()) await buttons.get(interaction.customId)?.execute(interaction);
        else if (interaction.isModalSubmit()) await modals.get(interaction.customId)?.execute(interaction);
    },
} satisfies Event<Events.InteractionCreate>;

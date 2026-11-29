import {ActionRowBuilder, ButtonBuilder, ButtonStyle, SlashCommandBuilder} from "discord.js";
import type {Command} from "../core/types.ts";

export default {
    data: new SlashCommandBuilder().setName("ping").setDescription("Replies with pong"),
    async execute(interaction) {
        const button = new ButtonBuilder().setCustomId("example").setLabel("Open modal").setStyle(ButtonStyle.Primary);
        await interaction.reply({
            content: "Pong!",
            components: [new ActionRowBuilder<ButtonBuilder>().addComponents(button)],
        });
    },
} satisfies Command;

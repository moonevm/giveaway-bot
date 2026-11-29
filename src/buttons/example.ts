import {LabelBuilder, ModalBuilder, TextInputBuilder, TextInputStyle} from "discord.js";
import type {Button} from "../core/types.ts";

export default {
    id: "example",
    async execute(interaction) {
        const input = new TextInputBuilder().setCustomId("text").setStyle(TextInputStyle.Short);
        const modal = new ModalBuilder()
            .setCustomId("example")
            .setTitle("Example")
            .addLabelComponents(new LabelBuilder().setLabel("Say something").setTextInputComponent(input));
        await interaction.showModal(modal);
    },
} satisfies Button;

import type {Modal} from "../core/types.ts";

export default {
    id: "example",
    async execute(interaction) {
        await interaction.reply(`You said: ${interaction.fields.getTextInputValue("text")}`);
    },
} satisfies Modal;

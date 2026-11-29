import type {
    ButtonInteraction,
    ChatInputCommandInteraction,
    ClientEvents,
    ModalSubmitInteraction,
    SlashCommandBuilder,
} from "discord.js";

export type Command = {
    data: Pick<SlashCommandBuilder, "name" | "toJSON">;
    execute(interaction: ChatInputCommandInteraction): unknown;
};

export type Button = {
    id: string;
    execute(interaction: ButtonInteraction): unknown;
};

export type Modal = {
    id: string;
    execute(interaction: ModalSubmitInteraction): unknown;
};

export type Event<K extends keyof ClientEvents = keyof ClientEvents> = {
    name: K;
    once?: boolean;
    execute(...args: ClientEvents[K]): unknown;
};

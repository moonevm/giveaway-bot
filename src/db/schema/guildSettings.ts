import {pgTable} from "drizzle-orm/pg-core";

export const GuildSettings = pgTable("guild_settings", (e) => ({
    guildId: e.text().primaryKey(),
    managerRoleId: e.text(),
    logChannelId: e.text(),
    embedColor: e.integer(),
}))

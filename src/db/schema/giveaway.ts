import {pgTable} from "drizzle-orm/pg-core";
import {generateId} from "../../utils/id.ts";

export const Giveaway = pgTable("giveaway", (e) => ({
    id: e.text().primaryKey().$defaultFn(() => generateId({prefix: "G"})),
    guildId: e.text().notNull(),
    channelId: e.text().notNull(),
    messageId: e.text().unique(),
    hostId: e.text().notNull(),
    prize: e.text().notNull(),
    description: e.text(),
    winnerCount: e.integer().notNull().default(1),
    endsAt: e.timestamp().notNull(),
    endedAt: e.timestamp(),
    createdAt: e.timestamp().notNull().defaultNow(),
}))

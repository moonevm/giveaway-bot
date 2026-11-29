import {pgTable, unique} from "drizzle-orm/pg-core";
import {generateId} from "../../utils/id.ts";
import {Giveaway} from "./giveaway.ts";

export const GiveawayEntry = pgTable("giveaway_entry", (e) => ({
    id: e.text().primaryKey().$defaultFn(() => generateId({prefix: "GE"})),
    giveawayId: e.text().notNull().references(() => Giveaway.id, {onDelete: "cascade"}),
    userId: e.text().notNull(),
    createdAt: e.timestamp().notNull().defaultNow(),
}), (table) => [unique().on(table.giveawayId, table.userId)])

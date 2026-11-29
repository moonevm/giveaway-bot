CREATE TABLE "blacklist" (
	"id" text PRIMARY KEY NOT NULL,
	"guildId" text NOT NULL,
	"userId" text NOT NULL,
	"reason" text,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "blacklist_guildId_userId_unique" UNIQUE("guildId","userId")
);
--> statement-breakpoint
CREATE TABLE "giveaway" (
	"id" text PRIMARY KEY NOT NULL,
	"guildId" text NOT NULL,
	"channelId" text NOT NULL,
	"messageId" text,
	"hostId" text NOT NULL,
	"prize" text NOT NULL,
	"description" text,
	"winnerCount" integer DEFAULT 1 NOT NULL,
	"endsAt" timestamp NOT NULL,
	"endedAt" timestamp,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "giveaway_messageId_unique" UNIQUE("messageId")
);
--> statement-breakpoint
CREATE TABLE "giveaway_entry" (
	"id" text PRIMARY KEY NOT NULL,
	"giveawayId" text NOT NULL,
	"userId" text NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "giveaway_entry_giveawayId_userId_unique" UNIQUE("giveawayId","userId")
);
--> statement-breakpoint
CREATE TABLE "giveaway_requirement" (
	"id" text PRIMARY KEY NOT NULL,
	"giveawayId" text NOT NULL,
	"roleId" text NOT NULL,
	CONSTRAINT "giveaway_requirement_giveawayId_roleId_unique" UNIQUE("giveawayId","roleId")
);
--> statement-breakpoint
CREATE TABLE "giveaway_winner" (
	"id" text PRIMARY KEY NOT NULL,
	"giveawayId" text NOT NULL,
	"userId" text NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "giveaway_winner_giveawayId_userId_unique" UNIQUE("giveawayId","userId")
);
--> statement-breakpoint
CREATE TABLE "guild_settings" (
	"guildId" text PRIMARY KEY NOT NULL,
	"managerRoleId" text,
	"logChannelId" text,
	"embedColor" integer
);
--> statement-breakpoint
ALTER TABLE "giveaway_entry" ADD CONSTRAINT "giveaway_entry_giveawayId_giveaway_id_fk" FOREIGN KEY ("giveawayId") REFERENCES "public"."giveaway"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "giveaway_requirement" ADD CONSTRAINT "giveaway_requirement_giveawayId_giveaway_id_fk" FOREIGN KEY ("giveawayId") REFERENCES "public"."giveaway"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "giveaway_winner" ADD CONSTRAINT "giveaway_winner_giveawayId_giveaway_id_fk" FOREIGN KEY ("giveawayId") REFERENCES "public"."giveaway"("id") ON DELETE cascade ON UPDATE no action;
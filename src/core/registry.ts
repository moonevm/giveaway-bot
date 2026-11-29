import {load} from "./load.ts";
import type {Button, Command, Modal} from "./types.ts";

export const commands = new Map((await load<Command>("commands")).map((c) => [c.data.name, c]));
export const buttons = new Map((await load<Button>("buttons")).map((b) => [b.id, b]));
export const modals = new Map((await load<Modal>("modals")).map((m) => [m.id, m]));

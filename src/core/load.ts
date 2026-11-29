import {Glob} from "bun";

export async function load<T>(folder: string) {
    const dir = `${import.meta.dir}/../${folder}`;
    const items: T[] = [];
    for await (const file of new Glob("**/*.ts").scan(dir)) {
        items.push((await import(`${dir}/${file}`)).default);
    }
    return items;
}

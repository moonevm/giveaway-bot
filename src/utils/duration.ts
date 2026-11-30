const units: Record<string, number> = {
    s: 1000,
    m: 60 * 1000,
    h: 60 * 60 * 1000,
    d: 24 * 60 * 60 * 1000,
    w: 7 * 24 * 60 * 60 * 1000,
};

export function parseDuration(input: string) {
    const value = input.replace(/\s/g, "").toLowerCase();
    if (!/^(\d+[smhdw])+$/.test(value)) return null;

    let total = 0;
    for (const [, amount, unit] of value.matchAll(/(\d+)([smhdw])/g)) {
        total += Number(amount) * units[unit!]!;
    }

    return total || null;
}

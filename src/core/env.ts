export function requireEnv(key: string) {
    const value = process.env[key];
    if (!value) throw new Error(`Environment ${key} not found`);
    return value
}
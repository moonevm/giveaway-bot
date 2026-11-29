export function generateId({ prefix, length = 10, separator = "-", includeUppercase = true, includeLowercase = false, includeNumbers = true }: { prefix: string, length?: number, separator?: string, includeUppercase?: boolean, includeLowercase?: boolean, includeNumbers?: boolean }) {
    const uppercase = "QWERTZUIOPASDFGHJKLYXCVBNM";
    const lowercase = "qwertzuiopasdfghjklyxcvbnm";
    const numbers = "0123456789";

    let pool = "";

    if (includeUppercase) pool += uppercase;
    if (includeLowercase) pool += lowercase;
    if (includeNumbers) pool += numbers;

    if (!pool) throw new Error("At least one character set must be included");

    let result = `${prefix}${separator}`;

    for (let i = 0; i < length; i++) {
        result += pool[Math.floor(Math.random() * pool.length)];
    }

    return result;
}
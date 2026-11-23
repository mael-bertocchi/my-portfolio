import { readFileSync } from 'node:fs';

/**
 * @function describe
 * @description Lists every key of a translation file, with the length of the lists, so that two files can be compared line by line
 *
 * @param {unknown} value The translation value to describe
 * @param {string} path The key leading to this value
 */
function describe(value, path) {
    if (Array.isArray(value)) {
        return [`${path} (${value.length} items)`];
    }
    if (value !== null && typeof value === 'object') {
        return Object.entries(value).flatMap(([key, child]) => describe(child, path ? `${path}.${key}` : key));
    }
    return [path];
}

/**
 * @function readKeys
 * @description Reads a locale file and returns the set of its described keys
 *
 * @param {string} language The language of the file in src/locales
 */
function readKeys(language) {
    return new Set(describe(JSON.parse(readFileSync(`src/locales/${language}.json`, 'utf8')), ''));
}

const fr = readKeys('fr');
const en = readKeys('en');
const missingInEn = [...fr].filter((key) => !en.has(key));
const missingInFr = [...en].filter((key) => !fr.has(key));

for (const key of missingInEn) {
    console.error(`Missing or different in en.json: ${key}`);
}
for (const key of missingInFr) {
    console.error(`Missing or different in fr.json: ${key}`);
}
if (missingInEn.length > 0 || missingInFr.length > 0) {
    process.exit(1);
}
console.log(`Locales in sync: ${fr.size} keys`);

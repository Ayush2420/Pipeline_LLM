export const extractVariables = (text) => {
    const regex = /{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g;

    const matches = [...text.matchAll(regex)];

    return [...new Set(matches.map((match) => match[1]))];
};
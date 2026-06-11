import { Effect } from "effect";

export type TokenList = (string | number)[];

type TokeniserSig = (input: string) => Effect.Effect<TokenList>;

const isNumber = (x: string): boolean => /\d/.test(x);
const isAlphabetical = (x: string): boolean => /[A-Za-z]/.test(x);

export const Tokeniser: TokeniserSig = Effect.fn(function* (input) {
    const output: TokenList = [];
    const len = input.length;
    let idx = 0;

    while (idx < len) {
        const curr = input[idx]!;

        // whitespace & ignored chars
        if (curr === " ") {
            idx++;
            continue;
        }

        // number
        if (isNumber(curr)) {
            let value = "";

            while (idx < len && isNumber(input[idx]!)) {
                value += input[idx];
                idx++;
            }

            output.push(Number(value));
            continue;
        }

        // identifiers, constants
        if (isAlphabetical(curr)) {
            let value = "";

            while (idx < len && isAlphabetical(input[idx]!)) {
                value += input[idx];
                idx++;
            }

            output.push(value);
            continue;
        }

        // remaining
        output.push(curr);
        idx++;
    }

    return output;
});
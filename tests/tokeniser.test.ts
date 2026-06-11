import { describe, test, expect } from "bun:test";
import { Tokeniser, type TokenList } from "../src/tokeniser";
import { Layer, ManagedRuntime } from "effect";

const runtime = ManagedRuntime.make(Layer.empty);

describe.concurrent("Tokeniser", () => {
    describe("Test cases", () => {
        const testCases: [string, TokenList][] = [
            ["1 + 1", [1, "+", 1]],
            ["1+1", [1, "+", 1]],
            ["3(PI / 10)", [3, "(", "PI", "/", 10, ")"]],
            ["(PI)", ["(", "PI", ")"]],
        ];

        test.each(testCases)("%p should tokenise to %p", (str, exp) => {
            const result = runtime.runSync(Tokeniser(str));
            expect(result).toStrictEqual(exp);
        });
    });
});
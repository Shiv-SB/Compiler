import { Schema as S } from "effect";

/*
Keywords (Reserved words with special meaning that are used for specific purposes only.)
Identifiers (Names used to identify variables, functions, classes, etc., components.)
Operators (Symbols used to perform manipulations and modifications on data.)
Literals.
Special Symbols.
Constants.
*/

export const Operators = S.Literals([
    "-",
    "+",
    "*",
    "/",
]);

export const SpecialSymbols = S.Literals([
    "(",
    ")",
]);

export const Constants = S.Literals([
    "PI",
    "e",
    "PHI",
]);

export const Literals = S.Number;

export type Operators_T = typeof Operators.Type;
export type Constants_T = typeof Constants.Type;
export type SpecialSymbols_T = typeof SpecialSymbols.Type;

import { Effect, Match, Schema as S } from "effect";
import type { TokenList } from "./tokeniser";
import { Operators, type Constants_T, type Operators_T, type SpecialSymbols_T, SpecialSymbols, Constants, Literals } from './schemas';
import { Literal } from "effect/Schema";
import { CompilerError } from "./lib";

type TokenType = "Operator" | "SpecialSymbol" | "Constant" | "Literal" | "Unknown";

type Node_T = {
    type: Extract<TokenType, "Operator">;
    value: Operators_T;
} | {
    type: Extract<TokenType, "Literal">;
    value: number;
} | {
    type: Extract<TokenType, "Constant">;
    value: Constants_T;
} | {
    type: Extract<TokenType, "SpecialSymbol">;
    value: SpecialSymbols_T;
} | {
    type: "Unknown";
    value: string | number;
}

class Node {
    public readonly type;
    public readonly value;
    constructor(node: Node_T) {
        this.type = node.type;
        this.value = node.value;
    }
}

type MatchSig = (token: TokenList[number]) => Node;

const validate = (
    schema: typeof Operators | typeof SpecialSymbols | typeof Constants | typeof Literals,
    x: unknown
): boolean => S.decodeUnknownResult(schema)(x)._tag === "Success";

const matcher: MatchSig = (t) => Match.value(t).pipe(
    Match.when((t) => validate(Operators, t), (v) => new Node({ type: "Operator", value: v as Operators_T })),
    Match.when((t) => validate(SpecialSymbols, t), (v) => new Node({ type: "SpecialSymbol", value: v as SpecialSymbols_T })),
    Match.when((t) => validate(Constants, t), (v) => new Node({ type: "Constant", value: v as Constants_T })),
    Match.when((t) => validate(Literals, t), (v) => new Node({ type: "Literal", value: Number(v) })),
    Match.orElse((t) => new Node({ type: "Unknown", value: t}))
);

type ConstructNodeListSig = (tokens: TokenList) => Effect.Effect<Node[], CompilerError>;

export const ConstructNodeList: ConstructNodeListSig = Effect.fn(function* (tokens) {
    const result: Node[] = [];
    const len = tokens.length;

    for (let i = 0; i < len; i++) {
        const token = tokens[i]!;
        if (token === " ") continue;
        const node = matcher(token);
        if (node.type === "Unknown") {
            return yield* new CompilerError({
                message: `Unable to lex token: ${node.value}`,
                stage: "Lexer",
            });
        }
        result.push(node);
    }
    return result;
});
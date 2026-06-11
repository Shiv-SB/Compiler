import { Data } from "effect";

export class CompilerError extends Data.TaggedError("CompilerError")<{
    message: string;
    stage: "Lexer";
    cause?: unknown;
}> { }

import { ZodTypeAny } from "zod/v4";
export declare enum McpZodTypeKind {
    Completable = "McpCompletable"
}
export type CompleteCallback<T extends ZodTypeAny = ZodTypeAny> = (value: T["_input"], context?: {
    arguments?: Record<string, string>;
}) => T["_input"][] | Promise<T["_input"][]>;
export interface CompletableDef<T extends ZodTypeAny = ZodTypeAny> {
    type: T;
    complete: CompleteCallback<T>;
    typeName: McpZodTypeKind.Completable;
}
/**
 * Wraps a Zod type to provide autocompletion capabilities. Useful for, e.g., prompt arguments in MCP.
 */
export declare function completable<T extends ZodTypeAny>(schema: T, complete: CompleteCallback<T>): T & {
    _def: (T extends {
        _def: infer D;
    } ? D : unknown) & CompletableDef<T>;
};
//# sourceMappingURL=completable.d.ts.map
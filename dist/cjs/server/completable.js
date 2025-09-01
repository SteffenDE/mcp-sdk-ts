"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.McpZodTypeKind = void 0;
exports.completable = completable;
var McpZodTypeKind;
(function (McpZodTypeKind) {
    McpZodTypeKind["Completable"] = "McpCompletable";
})(McpZodTypeKind || (exports.McpZodTypeKind = McpZodTypeKind = {}));
/**
 * Wraps a Zod type to provide autocompletion capabilities. Useful for, e.g., prompt arguments in MCP.
 */
function completable(schema, complete) {
    var _a;
    const target = schema;
    const originalDef = ((_a = target._def) !== null && _a !== void 0 ? _a : {});
    // Only mutate the existing _def object to respect read-only property semantics
    if (originalDef.typeName !==
        McpZodTypeKind.Completable) {
        originalDef.typeName =
            McpZodTypeKind.Completable;
        originalDef.type =
            schema;
    }
    originalDef.complete = complete;
    return schema;
}
//# sourceMappingURL=completable.js.map
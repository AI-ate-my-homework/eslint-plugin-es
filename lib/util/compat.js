/**
 * @fileoverview Access to APIs which moved between ESLint versions.
 */
"use strict"

/**
 * Get the source code object.
 * @param {RuleContext} context The rule context.
 * @returns {SourceCode} The source code object.
 */
function getSourceCode(context) {
    return context.sourceCode || context.getSourceCode()
}

/**
 * Get the scope of a given node.
 * @param {RuleContext} context The rule context.
 * @param {ASTNode} [node] The node which is being traversed. Defaults to `Program`.
 * @returns {Scope} The scope.
 */
function getScope(context, node) {
    const sourceCode = getSourceCode(context)

    return sourceCode.getScope
        ? sourceCode.getScope(node || sourceCode.ast)
        : context.getScope()
}

/**
 * Get the parser services.
 * @param {RuleContext} context The rule context.
 * @returns {object} The parser services.
 */
function getParserServices(context) {
    return (
        (context.sourceCode && context.sourceCode.parserServices) ||
        context.parserServices ||
        {}
    )
}

module.exports = { getParserServices, getScope, getSourceCode }

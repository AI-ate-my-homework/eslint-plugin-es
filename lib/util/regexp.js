/**
 * @fileoverview Shared handlers of the rules which check regular expressions.
 */
"use strict"

const { RegExpValidator } = require("regexpp")
const { getRegExpCalls } = require("../utils")
const { getScope } = require("./compat")

/**
 * Define handlers to check every RegExp literal and `RegExp` call.
 * @param {RuleContext} context The rule context.
 * @param {(node: ASTNode, pattern: string, flags: string) => void} verify The function to verify a regular expression.
 * @returns {Record<string, (node: ASTNode) => void>} The defined handlers.
 */
function defineRegExpHandlers(context, verify) {
    return {
        "Literal[regex]"(node) {
            const { pattern, flags } = node.regex
            verify(node, pattern || "", flags || "")
        },

        "Program:exit"() {
            const scope = getScope(context)
            for (const { node, pattern, flags } of getRegExpCalls(scope)) {
                verify(node, pattern || "", flags || "")
            }
        },
    }
}

/**
 * Define handlers to disallow a RegExp flag.
 * @param {RuleContext} context The rule context.
 * @param {string} flag The flag to disallow.
 * @returns {Record<string, (node: ASTNode) => void>} The defined handlers.
 */
function defineRegExpFlagHandlers(context, flag) {
    return defineRegExpHandlers(context, (node, _pattern, flags) => {
        if (flags.includes(flag)) {
            context.report({ node, messageId: "forbidden" })
        }
    })
}

/**
 * Define handlers to disallow a RegExp syntax.
 * @param {RuleContext} context The rule context.
 * @param {(found: (data?: object) => void, pattern: string) => object} createVisitor
 * The function to create `RegExpValidator` callbacks. The callbacks call `found` when they find the disallowed syntax. The data of the first call is used for the report.
 * @returns {Record<string, (node: ASTNode) => void>} The defined handlers.
 */
function defineRegExpSyntaxHandlers(context, createVisitor) {
    return defineRegExpHandlers(context, (node, pattern, flags) => {
        try {
            let foundData = null
            const found = data => {
                foundData = foundData || data || {}
            }

            const validator = new RegExpValidator(createVisitor(found, pattern))
            validator.validatePattern(
                pattern,
                0,
                pattern.length,
                flags.includes("u"),
            )

            if (foundData) {
                context.report({
                    node,
                    messageId: "forbidden",
                    data: foundData,
                })
            }
        } catch (error) {
            //istanbul ignore else
            if (error.message.startsWith("Invalid regular expression:")) {
                return
            }
            //istanbul ignore next
            throw error
        }
    })
}

module.exports = { defineRegExpFlagHandlers, defineRegExpSyntaxHandlers }

/**
 * @author Toru Nagashima <https://github.com/mysticatea>
 * See LICENSE file in root directory for full license.
 */
"use strict"

const { defineRegExpSyntaxHandlers } = require("../util/regexp")

module.exports = {
    meta: {
        docs: {
            description: "disallow RegExp named capture groups.",
            category: "ES2018",
            recommended: false,
            url:
                "http://mysticatea.github.io/eslint-plugin-es/rules/no-regexp-named-capture-groups.html",
        },
        fixable: null,
        messages: {
            forbidden: "ES2018 RegExp named capture groups are forbidden.",
        },
        schema: [],
        type: "problem",
    },
    create(context) {
        return defineRegExpSyntaxHandlers(context, found => ({
            onCapturingGroupEnter(_start, name) {
                if (name) {
                    found()
                }
            },
            onBackreference(_start, _end, ref) {
                if (typeof ref === "string") {
                    found()
                }
            },
        }))
    },
}

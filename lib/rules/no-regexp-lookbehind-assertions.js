/**
 * @author Toru Nagashima <https://github.com/mysticatea>
 * See LICENSE file in root directory for full license.
 */
"use strict"

const { defineRegExpSyntaxHandlers } = require("../util/regexp")

module.exports = {
    meta: {
        docs: {
            description: "disallow RegExp lookbehind assertions.",
            category: "ES2018",
            recommended: false,
            url:
                "http://mysticatea.github.io/eslint-plugin-es/rules/no-regexp-lookbehind-assertions.html",
        },
        fixable: null,
        messages: {
            forbidden: "ES2018 RegExp lookbehind assertions are forbidden.",
        },
        schema: [],
        type: "problem",
    },
    create(context) {
        return defineRegExpSyntaxHandlers(context, found => ({
            onLookaroundAssertionEnter(_start, kind) {
                if (kind === "lookbehind") {
                    found()
                }
            },
        }))
    },
}

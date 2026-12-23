/**
 * @author Toru Nagashima <https://github.com/mysticatea>
 * See LICENSE file in root directory for full license.
 */
"use strict"

const { defineRegExpSyntaxHandlers } = require("../util/regexp")

module.exports = {
    meta: {
        docs: {
            description: "disallow RegExp Unicode property escape sequences.",
            category: "ES2018",
            recommended: false,
            url:
                "http://mysticatea.github.io/eslint-plugin-es/rules/no-regexp-unicode-property-escapes.html",
        },
        fixable: null,
        messages: {
            forbidden:
                "ES2018 RegExp Unicode property escape sequences are forbidden.",
        },
        schema: [],
        type: "problem",
    },
    create(context) {
        return defineRegExpSyntaxHandlers(context, found => ({
            onUnicodePropertyCharacterSet() {
                found()
            },
        }))
    },
}

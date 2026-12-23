/**
 * @author Toru Nagashima <https://github.com/mysticatea>
 * See LICENSE file in root directory for full license.
 */
"use strict"

const { defineRegExpFlagHandlers } = require("../util/regexp")

module.exports = {
    meta: {
        docs: {
            description: "disallow RegExp `s` flag.",
            category: "ES2018",
            recommended: false,
            url:
                "http://mysticatea.github.io/eslint-plugin-es/rules/no-regexp-s-flag.html",
        },
        fixable: null,
        messages: {
            forbidden: "ES2018 RegExp 's' flag is forbidden.",
        },
        schema: [],
        type: "problem",
    },
    create(context) {
        return defineRegExpFlagHandlers(context, "s")
    },
}

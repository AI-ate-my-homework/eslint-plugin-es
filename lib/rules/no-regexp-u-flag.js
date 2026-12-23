/**
 * @author Toru Nagashima <https://github.com/mysticatea>
 * See LICENSE file in root directory for full license.
 */
"use strict"

const { defineRegExpFlagHandlers } = require("../util/regexp")

module.exports = {
    meta: {
        docs: {
            description: "disallow RegExp `u` flag.",
            category: "ES2015",
            recommended: false,
            url:
                "http://mysticatea.github.io/eslint-plugin-es/rules/no-regexp-u-flag.html",
        },
        fixable: null,
        messages: {
            forbidden: "ES2015 RegExp 'u' flag is forbidden.",
        },
        schema: [],
        type: "problem",
    },
    create(context) {
        return defineRegExpFlagHandlers(context, "u")
    },
}

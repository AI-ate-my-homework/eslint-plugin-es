/**
 * @author Toru Nagashima <https://github.com/mysticatea>
 * See LICENSE file in root directory for full license.
 */
"use strict"

const { defineRegExpSyntaxHandlers } = require("../util/regexp")

const scNamePattern = /^(?:Script(?:_Extensions)?|scx?)$/u
const scValuePattern = /^(?:Dogr|Dogra|Gong|Gunjala_Gondi|Hanifi_Rohingya|Maka|Makasar|Medefaidrin|Medf|Old_Sogdian|Rohg|Sogd|Sogdian|Sogo)$/u

function isNewUnicodePropertyKeyValuePair(key, value) {
    return scNamePattern.test(key) && scValuePattern.test(value)
}

function isNewBinaryUnicodeProperty(key) {
    return key === "Extended_Pictographic"
}

module.exports = {
    meta: {
        docs: {
            description:
                "disallow the new values of RegExp Unicode property escape sequences in ES2019",
            category: "ES2019",
            recommended: false,
            url:
                "http://mysticatea.github.io/eslint-plugin-es/rules/no-regexp-unicode-property-escapes-2019.html",
        },
        fixable: null,
        messages: {
            forbidden: "ES2019 '{{value}}' is forbidden.",
        },
        schema: [],
        type: "problem",
    },
    create(context) {
        return defineRegExpSyntaxHandlers(context, (found, pattern) => ({
            onUnicodePropertyCharacterSet(start, end, _kind, key, value) {
                if (
                    value
                        ? isNewUnicodePropertyKeyValuePair(key, value)
                        : isNewBinaryUnicodeProperty(key)
                ) {
                    found({ value: pattern.slice(start, end) })
                }
            },
        }))
    },
}

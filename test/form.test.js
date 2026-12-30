import test from "node:test";
import assert from "node:assert/strict";
import { validateFields, attachForm } from "../src/index.js";

const cases = [
  [
    "valid submission",
    {
      "name": "Ada",
      "email": "ada@example.com",
      "message": "Hello",
      "consent": true
    },
    {},
    true,
    false,
    null
  ],
  [
    "missing name",
    {
      "email": "ada@example.com",
      "message": "Hello",
      "consent": true
    },
    {},
    false,
    false,
    "name"
  ],
  [
    "bad email",
    {
      "name": "Ada",
      "email": "bad@",
      "message": "Hello",
      "consent": true
    },
    {},
    false,
    false,
    "email"
  ],
  [
    "whitespace message",
    {
      "name": "Ada",
      "email": "ada@example.com",
      "message": "  ",
      "consent": true
    },
    {},
    false,
    false,
    "message"
  ],
  [
    "unchecked consent",
    {
      "name": "Ada",
      "email": "ada@example.com",
      "message": "Hello",
      "consent": false
    },
    {},
    false,
    false,
    "consent"
  ],
  [
    "string consent rejected",
    {
      "name": "Ada",
      "email": "ada@example.com",
      "message": "Hello",
      "consent": "true"
    },
    {},
    false,
    false,
    "consent"
  ],
  [
    "honeypot",
    {
      "name": "Ada",
      "email": "ada@example.com",
      "message": "Hello",
      "consent": true,
      "website": "bot"
    },
    {},
    false,
    true,
    null
  ],
  [
    "message limit",
    {
      "name": "Ada",
      "email": "ada@example.com",
      "message": "Hello",
      "consent": true
    },
    {
      "maxMessageLength": 4
    },
    false,
    false,
    "message"
  ],
  [
    "custom fields",
    {
      "phone": "123"
    },
    {
      "required": [
        "phone"
      ],
      "consent": false,
      "honeypot": false
    },
    true,
    false,
    null
  ],
  [
    "optional consent",
    {
      "name": "Ada",
      "email": "ada@example.com",
      "message": "Hello"
    },
    {
      "consent": false
    },
    true,
    false,
    null
  ],
  [
    "prototype-named required field",
    {},
    {
      "required": [
        "__proto__"
      ],
      "consent": false
    },
    false,
    false,
    "__proto__"
  ]
];
for (const [name, fields, options, valid, spam, key] of cases) {
  test(name, () => {
    const result = validateFields(fields, options);
    assert.equal(result.valid, valid);
    assert.equal(result.spam, spam);
    if (key) assert.ok(Object.hasOwn(result.errors, key));
  });
}
test("invalid attach arguments", () => assert.throws(() => attachForm(null), TypeError));

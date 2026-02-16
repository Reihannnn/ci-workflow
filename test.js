const assert = require("assert");
const isValidEmail = require("./utils/emailValidator");

// Test valid email
assert.strictEqual(isValidEmail("reihan@gmail.com"), true);

// Test invalid email
assert.strictEqual(isValidEmail("reihan.com"), false);
assert.strictEqual(isValidEmail("reihan@"), false);

console.log("✅ All tests passed!");

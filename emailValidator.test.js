const isValidEmail = require("./utils/emailValidator");

test("email valid harus true", () => {
  expect(isValidEmail("reihan@gmail.com")).toBe(true);
});

test("email tanpa @ harus false", () => {
  expect(isValidEmail("reihangmail.com")).toBe(false);
});

test("email tanpa domain harus false", () => {
  expect(isValidEmail("reihan@")).toBe(false);
});

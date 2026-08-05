import { expect, it } from "vitest";
// @ts-expect-error plain CJS package without types
import demo from "cjs-demo";

it("loads a CJS dep with an internal relative require", () => {
  expect(demo.answer).toBe(42);
});

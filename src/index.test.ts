import { expect, it } from "vitest";

import { greet } from "./index";

it("greet function", () => {
  expect(greet("World")).toBe("Hello, World!");
});

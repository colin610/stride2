import { describe, expect, it } from "vitest";
import { cn } from "./utils";

describe("cn", () => {
  it("merges tailwind classes and drops conflicts", () => {
    expect(cn("px-2 py-1", "px-4")).toBe("py-1 px-4");
  });

  it("handles conditional class names", () => {
    const shouldHide = "hidden".length === 0;
    const shouldShow = "block".length > 0;

    expect(cn("base", shouldHide && "hidden", shouldShow && "block")).toBe("base block");
  });
});

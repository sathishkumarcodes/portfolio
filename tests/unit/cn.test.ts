import { describe, expect, it } from "vitest";
import { cn } from "@/lib/utils";

describe("cn", () => {
  it("keeps custom font-size tokens next to colour classes", () => {
    expect(cn("font-mono text-label uppercase text-ink-2")).toBe("font-mono text-label uppercase text-ink-2");
    expect(cn("text-meta text-ink-3")).toBe("text-meta text-ink-3");
  });
  it("still resolves conflicts within each group", () => {
    expect(cn("text-label", "text-meta")).toBe("text-meta");
    expect(cn("text-ink-2", "text-gap")).toBe("text-gap");
  });
});

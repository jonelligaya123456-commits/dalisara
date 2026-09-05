import { describe, expect, it } from "vitest";
import {
  createContentSecurityPolicy,
  getFrameAncestors,
  localPortfolioOrigins,
  portfolioProductionOrigins,
} from "../lib/framing-policy";

const unchangedDirectives = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "script-src-attr 'none'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self'",
  "font-src 'self'",
  "connect-src 'self'",
  "media-src 'none'",
  "worker-src 'none'",
  "frame-src 'none'",
  "child-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "manifest-src 'none'",
] as const;

describe("Dalisara framing policy", () => {
  it("permits only the verified portfolio origin in production", () => {
    const ancestors = getFrameAncestors({
      nodeEnv: "production",
      vercelEnv: "production",
    });

    expect(ancestors).toEqual(["'self'", ...portfolioProductionOrigins]);
    expect(ancestors).not.toContain("*");
    expect(ancestors.join(" ")).not.toContain("localhost");
    expect(ancestors.join(" ")).not.toContain("127.0.0.1");
  });

  it("permits only exact local portfolio origins during development", () => {
    expect(
      getFrameAncestors({ nodeEnv: "development", vercelEnv: undefined }),
    ).toEqual(["'self'", ...localPortfolioOrigins]);
  });

  it("keeps previews closed to cross-origin framing", () => {
    expect(
      getFrameAncestors({ nodeEnv: "production", vercelEnv: "preview" }),
    ).toEqual(["'self'"]);
  });

  it("changes only frame-ancestors in the established CSP", () => {
    const policy = createContentSecurityPolicy({
      nodeEnv: "production",
      vercelEnv: "production",
    });

    for (const directive of unchangedDirectives) {
      expect(policy).toContain(directive);
    }
    expect(policy).toContain(
      "frame-ancestors 'self' https://ligayaautomation.com",
    );
    expect(policy).not.toContain("frame-ancestors 'none'");
    expect(policy).not.toContain("'unsafe-eval'");
    expect(policy).not.toContain("*");
  });
});

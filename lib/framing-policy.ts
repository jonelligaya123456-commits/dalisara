export const portfolioProductionOrigins = [
  "https://ligayaautomation.com",
] as const;

export const localPortfolioOrigins = [
  "http://localhost:3000",
  "http://127.0.0.1:3000",
] as const;

type FramingEnvironment = {
  nodeEnv?: string;
  vercelEnv?: string;
};

export function getFrameAncestors({
  nodeEnv,
  vercelEnv,
}: FramingEnvironment): readonly string[] {
  if (nodeEnv === "development") {
    return ["'self'", ...localPortfolioOrigins];
  }

  if (vercelEnv === "production") {
    return ["'self'", ...portfolioProductionOrigins];
  }

  // Preview and local production builds stay closed to cross-origin framing.
  return ["'self'"];
}

export function createContentSecurityPolicy(
  environment: FramingEnvironment,
): string {
  const frameAncestors = getFrameAncestors(environment).join(" ");

  return [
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
    `frame-ancestors ${frameAncestors}`,
    "manifest-src 'none'",
  ].join("; ");
}

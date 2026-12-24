import React from "react";

interface JsonLdProps {
  data: Record<string, unknown>;
}

/**
 * Safe JSON-LD structured data injector.
 * Escapes `<` as `\u003c` to prevent script-tag breakout XSS.
 */
export function JsonLd({ data }: JsonLdProps) {
  const safeJson = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJson }}
    />
  );
}

/**
 * Publishing rules. Content has a `status`:
 *   draft     – being written; may contain <Gap> placeholders
 *   review    – written, waiting for Sathish's approval
 *   published – approved for the public site
 *
 * Production builds include only `published` content. Drafts and review content are visible in
 * `next dev`, and in a local preview build (`npm run build:preview`) that must never be deployed.
 * Because pages are rendered on the server and unpublished routes are never generated, draft
 * text does not reach production HTML, RSC payloads, client bundles or metadata.
 */
export type PublishStatus = "draft" | "review" | "published";

export function includeDrafts(): boolean {
  const preview = process.env.INCLUDE_DRAFTS === "true";
  if (preview && process.env.VERCEL_ENV === "production") {
    throw new Error("INCLUDE_DRAFTS must never be set for a production deployment.");
  }
  return process.env.NODE_ENV !== "production" || preview;
}

export function isVisible(status: PublishStatus): boolean {
  return status === "published" || includeDrafts();
}

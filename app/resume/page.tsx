import type { Metadata } from "next";
import { site } from "@/data/site";
import { MatterPageHeader } from "@/components/home/series";
import { ButtonLink } from "@/components/ui/button";
import { includeDrafts } from "@/lib/visibility";
import { Gap } from "@/components/ui/gap";
import { contactLinks } from "@/components/layout/site-footer";
import { ExternalLink } from "@/components/ui/external-link";

export const metadata: Metadata = {
  title: "Resume",
  description: "Resume of Sathish Balaji Kumar, product leader and former software engineer.",
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  const resume = site.links.resume;
  return (
    <>
      <MatterPageHeader title="The short version." intro={<p>The case studies show how I work. The resume is the one-page summary of where.</p>} />
    <div className="site-container pt-10 md:pt-12">
      <div className="mt-10 flex flex-wrap gap-3">
        {resume ? (
          <ButtonLink href={resume}>Download resume (PDF)</ButtonLink>
        ) : includeDrafts() ? (
          <Gap>Add a public resume PDF to /public and set RESUME_URL=/resume.pdf</Gap>
        ) : (
          <p className="text-ink-2">A downloadable resume is coming soon. In the meantime, I’m happy to share one directly.</p>
        )}
      </div>
      <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
        {contactLinks()
          .filter((l) => l.label !== "Resume")
          .map((l) => (
            <li key={l.label}>
              <ExternalLink href={l.href} className="link-underline text-ink">{l.label}</ExternalLink>
            </li>
          ))}
      </ul>
    </div>
    </>
  );
}

import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";

import { ProjectInquiryForm } from "@/components/ProjectInquiryForm";
import { StudioPageFrame } from "@/components/StudioPageFrame";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact",
  description:
    "Have an architectural idea or design concept to explore? Contact SkyOzark by email.",
  path: "/contact",
});

const CONTACT_OPTIONS = [
  {
    label: "Email SkyOzark",
    value: "skyozark@gmail.com",
    href: "mailto:skyozark@gmail.com?subject=Project%20inquiry%20for%20SkyOzark",
    icon: Mail,
  },
];

export default function ContactPage() {
  return (
    <StudioPageFrame
      eyebrow="Start a Conversation"
      title={
        <>
          Tell us what you&apos;re{" "}
          <span className="italic text-bronze">imagining.</span>
        </>
      }
      description="Have an architectural idea or a design concept to explore? Get in touch with SkyOzark to start a conversation."
    >
      <div className="grid items-start gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="grid gap-5">
          <div className="ios-glass-strong rounded-[30px] p-6 sm:p-8">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-bronze">
              Get in touch
            </p>
            <h2 className="mt-4 max-w-xl font-serif text-3xl font-normal sm:text-4xl">
              Every thoughtful space begins with a conversation.
            </h2>
            <div className="mt-7 grid gap-3">
              {CONTACT_OPTIONS.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className="ios-glass group flex items-center gap-4 rounded-[22px] p-4 transition-colors hover:border-bronze/40 hover:bg-white/[0.08]"
                  >
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-bronze/15 text-bronze">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[9px] font-semibold uppercase tracking-[0.2em] text-stone">
                        {item.label}
                      </span>
                      <span className="mt-1 block truncate text-sm text-ivory">
                        {item.value}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-stone transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-bronze"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </div>
          <div className="ios-glass relative overflow-hidden rounded-[28px] p-6">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_25%,rgba(214,185,140,0.18),transparent_48%)]" />
            <div className="relative">
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-bronze">
                Portfolio context
              </p>
              <h2 className="mt-2 font-serif text-2xl font-normal">
                A starting point, not a finished brief.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-stone">
                SkyOzark is an emerging design identity. This website presents
                concept studies, not an established architecture practice or a
                list of confirmed professional services.
              </p>
              <Link
                href="/projects"
                className="group mt-5 inline-flex items-center gap-2 text-xs font-medium text-ivory transition-colors hover:text-bronze"
              >
                Explore concept studies
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>

        <div className="ios-glass-strong rounded-[30px] p-6 sm:p-9">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-bronze">
            Project Inquiry
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal sm:text-4xl">
            Tell us what you&apos;re planning.
          </h2>
          <p className="mt-3 mb-7 text-sm leading-relaxed text-stone">
            Share a little about the place and the idea you would like to
            explore. Submitting opens your email app; it does not create a
            project agreement.
          </p>
          <ProjectInquiryForm />
        </div>
      </div>
      <section className="ios-glass mt-6 rounded-[28px] p-6 sm:p-8">
        <div className="grid gap-4 sm:grid-cols-[0.8fr_1.2fr] sm:items-center">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.26em] text-bronze">
              A useful first note
            </p>
            <h2 className="mt-1 max-w-3xl font-serif text-xl sm:text-2xl">
              Context helps shape the conversation.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-stone">
            You may include the type of space, what it needs to support, and
            which questions are still open. No address or additional contact
            channel is published for SkyOzark.
          </p>
        </div>
      </section>
    </StudioPageFrame>
  );
}

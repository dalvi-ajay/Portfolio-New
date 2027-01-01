import { profile, whatsappUrl } from "@/data/portfolio";
import ContactForm from "./ContactForm";
import InspectFrame from "./InspectFrame";
import MagneticLink from "./MagneticLink";
import Reveal from "./Reveal";
import {
  ArrowUpRightIcon,
  CalendarIcon,
  DownloadIcon,
  MailIcon,
  PhoneIcon,
  WhatsAppIcon,
  socialIcons,
} from "./icons";

export default function Contact() {
  return (
    <section
      id="contact"
      className="inspect-frame relative py-20 sm:py-28 lg:py-32"
    >
      <InspectFrame
        name="Contact"
        spec="card · split 0.95fr / 1.05fr"
        dev={`<section id="contact" className="grid lg:grid-cols-[0.95fr_1.05fr]">`}
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="inspect-outline relative overflow-hidden rounded-2xl border border-line bg-gradient-to-b from-card-hover to-card px-4 py-8 sm:rounded-[2rem] sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <div className="grid-bg pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]" />
          <div className="pointer-events-none absolute -top-28 right-0 h-64 w-full max-w-[36rem] rounded-full bg-accent/[0.12] blur-3xl" />

          <div className="relative grid gap-10 sm:gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <Reveal className="min-w-0">
              <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-accent">
                <span className="h-px w-6 shrink-0 bg-accent/60" />
                Get in touch
              </p>

              <h2 className="mt-5 max-w-xl text-balance text-[1.75rem] font-semibold leading-[1.12] tracking-tight text-foreground sm:text-4xl lg:text-[2.6rem]">
                Hiring, or have a project in mind?{" "}
                <em className="accent-serif text-accent">Let&apos;s talk.</em>
              </h2>

              <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted sm:mt-5 sm:text-base">
                I&apos;m open to full-time front-end roles and freelance
                projects. Whether you&apos;re building a team or shipping a
                product, tell me what you&apos;re working on — I usually reply
                within 1–2 days.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3">
                <MagneticLink
                  href={`mailto:${profile.email}`}
                  className="group inline-flex max-w-full min-w-0 items-center justify-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-accent-contrast sm:gap-2.5 sm:px-5 sm:py-3"
                >
                  <MailIcon className="h-4 w-4 shrink-0" />
                  <span className="min-w-0 break-all sm:break-normal">
                    {profile.email}
                  </span>
                </MagneticLink>

                {whatsappUrl !== "#" ? (
                  <MagneticLink
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex max-w-full min-w-0 items-center justify-center gap-2 rounded-full border border-line bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent/40 hover:bg-card-hover sm:px-5 sm:py-3"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0 text-accent" />
                    <span>WhatsApp</span>
                    <ArrowUpRightIcon className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </MagneticLink>
                ) : null}

                {profile.bookingUrl !== "#" ? (
                  <MagneticLink
                    href={profile.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex max-w-full min-w-0 items-center justify-center gap-2 rounded-full border border-line bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-line-strong hover:bg-card-hover sm:px-5 sm:py-3"
                  >
                    <CalendarIcon className="h-4 w-4 shrink-0 text-accent" />
                    <span>Book a call</span>
                    <ArrowUpRightIcon className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </MagneticLink>
                ) : (
                  <MagneticLink
                    href={`tel:${profile.phone}`}
                    className="group inline-flex max-w-full min-w-0 items-center justify-center gap-2 rounded-full border border-line bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-line-strong hover:bg-card-hover sm:px-5 sm:py-3"
                  >
                    <PhoneIcon className="h-4 w-4 shrink-0 text-accent" />
                    <span className="whitespace-nowrap">
                      {profile.phoneDisplay}
                    </span>
                  </MagneticLink>
                )}

                {profile.resumeUrl !== "#" ? (
                  <a
                    href={profile.resumeUrl}
                    download
                    className="inline-flex max-w-full min-w-0 items-center justify-center gap-2 rounded-full border border-line bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-line-strong hover:bg-card-hover sm:px-5 sm:py-3"
                  >
                    <DownloadIcon className="h-4 w-4 shrink-0 text-accent" />
                    <span>Résumé</span>
                  </a>
                ) : null}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-3 sm:mt-8">
                <div className="flex shrink-0 items-center gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
                    Find me on
                  </span>
                  <span className="h-px w-6 bg-line" />
                </div>
                <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                  {profile.socials.map((social) => {
                    const Icon = socialIcons[social.icon];
                    return (
                      <a
                        key={social.label}
                        href={social.url}
                        target={
                          social.url.startsWith("mailto:") ? undefined : "_blank"
                        }
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line bg-card text-muted transition-colors hover:border-accent/40 hover:text-accent sm:h-10 sm:w-10"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            <Reveal delay={120} className="min-w-0">
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

import type { ReactNode } from "react";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { TrackedLink } from "@/components/analytics/tracked-link";
import { PartnerPricing } from "@/components/partner-pricing";
import { isOutboundHref } from "@/lib/analytics";
import { TestimonialCard } from "@/components/testimonial-card";
import { resolveTestimonials } from "@/lib/testimonials";
import type {
  ContentPageRecord,
  ContentSection,
  FeatureItem,
  SiteContext,
  TestimonialItem,
} from "@/lib/types";

type ContentPageProps = {
  page: ContentPageRecord;
  siteContext: SiteContext;
  /** Rendered after the content sections — for route-specific UI such as forms. */
  children?: ReactNode;
  /** Testimonials from /clients, for `testimonial_highlights` sections. */
  testimonials?: TestimonialItem[];
};

export type RenderSectionContext = {
  /** Testimonial items from the /clients page; feeds `testimonial_highlights`. */
  testimonials?: TestimonialItem[];
};

export function renderSection(section: ContentSection, context: RenderSectionContext = {}) {
  switch (section.type) {
    case "prose":
      return (
        <section className="section-stack" key={section.title}>
          <div className="space-y-4">
            <h2 className="section-title text-teal-deep">{section.title}</h2>
            <div className="section-copy">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.bullets?.length ? (
                <ul className="section-list list-disc">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        </section>
      );
    case "feature_grid": {
      const renderCard = (item: FeatureItem) => {
        const isLink = Boolean(item.href && item.label);
        return (
          <article
            className={`feature-card flex flex-col rounded-[1.5rem]${isLink ? "" : " feature-card--flat"}`}
            key={item.title}
          >
            {item.image ? (
              <div className="mb-4 overflow-hidden rounded-[1rem] border border-line bg-white/70">
                <img
                  alt={item.imageAlt ?? ""}
                  className="h-48 w-full object-contain p-3"
                  loading="lazy"
                  src={item.image}
                />
              </div>
            ) : null}
            {item.eyebrow && !section.flat ? (
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-green">
                {item.eyebrow}
              </p>
            ) : null}
            <h3>{item.title}</h3>
            <p className="mt-3">{item.body}</p>
            {item.href && item.label ? (
              <TrackedLink
                className="mt-auto inline-flex pt-5 font-semibold text-teal"
                event={{
                  name: "cta_click",
                  params: {
                    cta_label: item.label,
                    cta_location: "feature_grid",
                    cta_destination: item.href,
                    outbound: isOutboundHref(item.href),
                  },
                }}
                href={item.href}
              >
                {item.label}
              </TrackedLink>
            ) : null}
          </article>
        );
      };
      const limit =
        section.collapseAfter && section.collapseAfter < section.items.length
          ? section.collapseAfter
          : section.items.length;
      const shown = section.items.slice(0, limit);
      const hidden = section.items.slice(limit);
      return (
        <section className="section-stack" key={section.title}>
          <h2 className="section-title text-teal-deep">{section.title}</h2>
          {section.intro ? (
            <div className="section-copy">
              <p>{section.intro}</p>
            </div>
          ) : null}
          <div className="feature-grid">{shown.map(renderCard)}</div>
          {hidden.length ? (
            // Native disclosure: works without JavaScript, and the hidden cards stay in the page for search.
            <details className="feature-grid-more">
              <summary className="button-link secondary">
                Read more ({hidden.length} more)
              </summary>
              <div className="feature-grid">{hidden.map(renderCard)}</div>
            </details>
          ) : null}
          {section.cta ? (
            <div>
              <TrackedLink
                className="button-link primary"
                event={{
                  name: "cta_click",
                  params: {
                    cta_label: section.cta.label,
                    cta_location: "feature_grid",
                    cta_destination: section.cta.href,
                    outbound: isOutboundHref(section.cta.href),
                  },
                }}
                href={section.cta.href}
              >
                {section.cta.label}
              </TrackedLink>
            </div>
          ) : null}
        </section>
      );
    }
    case "timeline":
      return (
        <section className="section-stack" key={section.title}>
          <h2 className="section-title text-teal-deep">{section.title}</h2>
          <div className="grid gap-4">
            {section.items.map((item) => (
              <article
                className="feature-card feature-card--flat rounded-[1.5rem] md:grid md:grid-cols-[120px_1fr] md:items-start md:gap-6"
                key={`${item.title}-${item.year ?? "present"}`}
              >
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-green">
                  {item.year ?? "Now"}
                </p>
                <div className="mt-3 space-y-2 md:mt-0">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      );
    case "quote":
      return (
        <section className="quote-block rounded-[1.75rem]" key={section.attribution}>
          <p>&quot;{section.quote}&quot;</p>
          <span className="mt-4 inline-block text-sm font-semibold uppercase tracking-[0.16em] text-teal">
            {section.attribution}
          </span>
        </section>
      );
    case "resource_list":
      return (
        <section className="section-stack" key={section.title}>
          <div className="space-y-4">
            <h2 className="section-title text-teal-deep">{section.title}</h2>
            <p className="max-w-3xl text-base leading-7 text-foreground/75">
              {section.description}
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {section.items.map((item) => (
              <article className="feature-card rounded-[1.5rem]" key={item.title}>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-green">
                  {item.kind}
                </p>
                <h3 className="mt-3">{item.title}</h3>
                <p className="mt-3">{item.body}</p>
                <TrackedLink
                  className="mt-5 inline-flex font-semibold text-teal"
                  event={{
                    name: "cta_click",
                    params: {
                      cta_label: item.label,
                      cta_location: "resource_list",
                      cta_destination: item.href,
                      outbound: isOutboundHref(item.href),
                    },
                  }}
                  href={item.href}
                  rel="noreferrer"
                  target="_blank"
                >
                  {item.label}
                </TrackedLink>
              </article>
            ))}
          </div>
        </section>
      );
    case "contact_cards":
      return (
        <section className="section-stack" key={section.title}>
          <h2 className="section-title text-teal-deep">{section.title}</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {section.items.map((item) => (
              <article
                className={`feature-card rounded-[1.5rem]${item.href && item.label ? "" : " feature-card--flat"}`}
                key={item.title}
              >
                <div className="flex items-center gap-3">
                  {item.image ? (
                    <img
                      alt={item.imageAlt ?? ""}
                      className="h-6 w-8 rounded-[0.3rem] border border-line object-cover"
                      src={item.image}
                    />
                  ) : null}
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-green">
                    {item.eyebrow}
                  </p>
                </div>
                <h3 className="mt-3">{item.title}</h3>
                <p className="mt-3 whitespace-pre-line">{item.body}</p>
                {item.href && item.label ? (
                  <TrackedLink
                    className="mt-5 inline-flex font-semibold text-teal"
                    event={{
                      name: "cta_click",
                      params: {
                        cta_label: item.label,
                        cta_location: "contact_cards",
                        cta_destination: item.href.startsWith("mailto:") ? "mailto" : item.href,
                        outbound: isOutboundHref(item.href),
                      },
                    }}
                    href={item.href}
                  >
                    {item.label}
                  </TrackedLink>
                ) : null}
              </article>
            ))}
          </div>
        </section>
      );
    case "pricing_tiers":
      return <PartnerPricing key={section.title} section={section} />;
    case "statements":
      return (
        <section
          aria-label={section.items.map((item) => item.label).join(", ")}
          className="site-panel hero-panel-warm statements rounded-[2rem] p-7 md:p-10"
          key={section.items.map((item) => item.label).join("-")}
        >
          <div className="statements-grid">
            {section.items.map((item) => (
              <article className="statement" key={item.label}>
                <h2 className="statement-label">{item.label}</h2>
                <p className="statement-body">{item.body}</p>
              </article>
            ))}
          </div>
        </section>
      );
    case "logo_grid":
      return (
        <section className="section-stack" key={section.title}>
          <h2 className="section-title text-teal-deep">{section.title}</h2>
          <div
            className={
              section.compact
                ? "grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6"
                : "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            }
          >
            {section.items.map((item) => {
              const isLink = Boolean(item.href);
              const tileClassName = section.compact
                ? `feature-card flex aspect-[3/2] items-center justify-center rounded-[1rem] p-4${isLink ? " transition-transform duration-200 hover:scale-[1.03]" : " feature-card--flat"}`
                : `feature-card flex aspect-[4/3] items-center justify-center rounded-[1.5rem] p-8${isLink ? " transition-transform duration-200 hover:scale-[1.03]" : " feature-card--flat"}`;
              const logo = item.logo ? (
                <img
                  alt={`${item.name} logo`}
                  className={`max-h-full max-w-full object-contain filter grayscale transition-all${isLink ? " hover:grayscale-0" : ""}`}
                  src={item.logo}
                />
              ) : (
                <span className="logo-grid-name">{item.name}</span>
              );

              return item.href ? (
                <TrackedLink
                  className={tileClassName}
                  event={{
                    name: "select_content",
                    params: {
                      content_type: "partner_logo",
                      content_id: item.name,
                      outbound: isOutboundHref(item.href),
                    },
                  }}
                  href={item.href}
                  key={item.name}
                  title={`Visit ${item.name}`}
                >
                  {logo}
                </TrackedLink>
              ) : (
                <article className={tileClassName} key={item.name}>
                  {logo}
                </article>
              );
            })}
          </div>
        </section>
      );
    case "media_prose":
      return (
        <section className="section-stack" key={section.title}>
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div className={section.imagePosition === "right" ? "md:order-2" : ""}>
              <div className="overflow-hidden rounded-[2rem] border border-line shadow-shadow">
                <img
                  alt={section.imageAlt}
                  className="aspect-video w-full object-cover md:aspect-square"
                  src={section.image}
                />
              </div>
              {section.caption ? (
                <p className="mt-3 text-center text-sm italic text-foreground/60">
                  {section.caption}
                </p>
              ) : null}
            </div>
            <div className={`space-y-4 ${section.imagePosition === "right" ? "md:order-1" : ""}`}>
              <h2 className="section-title text-teal-deep">{section.title}</h2>
              <div className="section-copy">
                {section.paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
                {section.bullets?.length ? (
                  <ul className="section-list list-disc">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      );
    case "gallery_grid":
      return (
        <section className="section-stack" key={section.title}>
          <div className="space-y-4">
            <h2 className="section-title text-teal-deep">{section.title}</h2>
            {section.description ? (
              <p className="max-w-3xl text-base leading-7 text-foreground/75">
                {section.description}
              </p>
            ) : null}
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {section.items.map((item, index) => (
              <article
                className="feature-card feature-card--flat flex flex-col rounded-[1.5rem]"
                key={`${item.title}-${index}`}
              >
                {item.image ? (
                  <div className="flex h-56 items-center justify-center overflow-hidden rounded-[1rem] border border-line bg-white p-3">
                    <img
                      alt={item.imageAlt ?? item.title}
                      className="max-h-full max-w-full object-contain"
                      src={item.image}
                    />
                  </div>
                ) : null}
                <h3 className="mt-4">{item.title}</h3>
                {item.subtitle ? (
                  <p className="mt-1 text-sm text-foreground/70">{item.subtitle}</p>
                ) : null}
              </article>
            ))}
          </div>
        </section>
      );
    case "comparison":
      return (
        <section className="section-stack" key={section.title}>
          <div className="space-y-4">
            <h2 className="section-title text-teal-deep">{section.title}</h2>
            {section.description ? (
              <p className="max-w-3xl text-base leading-7 text-foreground/75">
                {section.description}
              </p>
            ) : null}
          </div>
          <div className="grid gap-4">
            {section.rows.map((row) => (
              <article className="site-panel rounded-[1.5rem] p-6" key={row.label}>
                <h3 className="font-display text-xl leading-tight tracking-[-0.02em] text-teal-deep">
                  {row.label}
                </h3>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <div className="rounded-[1rem] border border-line bg-white/60 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground/55">
                      {section.columns[0]}
                    </p>
                    <p className="mt-2 leading-7 text-foreground/75">{row.before}</p>
                  </div>
                  <div className="rounded-[1rem] border border-green/30 bg-[rgba(138,143,0,0.06)] p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-green">
                      {section.columns[1]}
                    </p>
                    <p className="mt-2 leading-7 text-foreground/85">{row.after}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      );
    case "journey_cards":
      return (
        <section className="section-stack" key={section.title}>
          <h2 className="section-title text-teal-deep">{section.title}</h2>
          <div className="feature-grid">
            {section.items.map((item) => (
              <article
                className="feature-card flex flex-col rounded-[1.5rem]"
                key={item.title}
              >
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-green">
                  {item.audience}
                </p>
                <h3>{item.title}</h3>
                <p className="mt-3">{item.question}</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                  {item.links.map((link) => (
                    <TrackedLink
                      className={`button-link ${link.variant}`}
                      event={{
                        name: "cta_click",
                        params: {
                          cta_label: link.label,
                          cta_location: "journey_cards",
                          cta_destination: link.href,
                          outbound: isOutboundHref(link.href),
                        },
                      }}
                      href={link.href}
                      key={link.label}
                    >
                      {link.label}
                    </TrackedLink>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      );
    case "video":
      return (
        <section className="section-stack" key={section.title}>
          <div className="space-y-4">
            <h2 className="section-title text-teal-deep">{section.title}</h2>
            {section.description ? (
              <p className="max-w-3xl text-base leading-7 text-foreground/75">
                {section.description}
              </p>
            ) : null}
          </div>
          <div className="overflow-hidden rounded-[1.5rem] border border-line bg-black shadow-shadow">
            <iframe
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="aspect-video w-full"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              src={section.videoUrl}
              title={section.videoTitle}
            />
          </div>
          {section.caption ? (
            <p className="text-center text-sm italic text-foreground/60">{section.caption}</p>
          ) : null}
        </section>
      );
    case "testimonial_grid":
      return (
        <section className="section-stack" key={section.title}>
          <div className="space-y-4">
            <h2 className="section-title text-teal-deep">{section.title}</h2>
            {section.description ? (
              <p className="max-w-3xl text-base leading-7 text-foreground/75">
                {section.description}
              </p>
            ) : null}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {section.items.map((item, index) => (
              <TestimonialCard item={item} key={`${item.organization}-${index}`} />
            ))}
          </div>
        </section>
      );
    case "testimonial_highlights": {
      const quotes = resolveTestimonials(context.testimonials, {
        audience: section.audience,
        limit: section.limit,
        includeVideo: section.includeVideo,
      });
      if (quotes.length === 0) return null;
      const linkLabel = section.linkLabel ?? "See all client stories";
      const linkHref = section.linkHref ?? "/clients";
      return (
        <section className="section-stack" key={`${section.type}-${section.audience}-${section.title}`}>
          <div className="space-y-4">
            <h2 className="section-title text-teal-deep">{section.title}</h2>
            {section.description ? (
              <p className="max-w-3xl text-base leading-7 text-foreground/75">
                {section.description}
              </p>
            ) : null}
          </div>
          <div className={`grid gap-4 md:grid-cols-2${quotes.length > 2 ? " lg:grid-cols-3" : ""}`}>
            {quotes.map((item, index) => (
              <TestimonialCard item={item} key={`${item.organization}-${index}`} />
            ))}
          </div>
          <div>
            <TrackedLink
              className="button-link secondary"
              event={{
                name: "cta_click",
                params: {
                  cta_label: linkLabel,
                  cta_location: "testimonial_highlights",
                  cta_destination: linkHref,
                },
              }}
              href={linkHref}
            >
              {linkLabel}
            </TrackedLink>
          </div>
        </section>
      );
    }
    case "people_grid":
      return (
        <section className="section-stack" key={section.title}>
          <div className="space-y-4">
            <h2 className="section-title text-teal-deep">{section.title}</h2>
            {section.description ? (
              <p className="max-w-3xl text-base leading-7 text-foreground/75">
                {section.description}
              </p>
            ) : null}
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {section.items.map((person) => (
              <article className="feature-card feature-card--flat rounded-[1.5rem]" key={person.name}>
                {person.image ? (
                  <img
                    alt={person.imageAlt ?? `Portrait of ${person.name}`}
                    className="h-24 w-24 rounded-full border border-line object-cover"
                    src={person.image}
                  />
                ) : null}
                {person.eyebrow ? (
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-green">
                    {person.eyebrow}
                  </p>
                ) : null}
                <h3 className={person.eyebrow ? "mt-2" : "mt-4"}>{person.name}</h3>
                <p className="mt-1 text-sm text-foreground/70">{person.role}</p>
              </article>
            ))}
          </div>
        </section>
      );
    case "newsletter_signup":
      return (
        <section
          className="rounded-[1.9rem] border border-line bg-[linear-gradient(135deg,rgba(209,0,52,0.05),rgba(138,143,0,0.04))] p-6 md:p-8"
          id="newsletter"
          key={section.title}
        >
          <div className="grid gap-5 md:grid-cols-2 md:items-center">
            <div className="space-y-3">
              <span className="eyebrow">Stay in touch</span>
              <h2 className="section-title text-teal-deep">{section.title}</h2>
              <p className="text-base leading-7 text-foreground/78">{section.body}</p>
            </div>
            <NewsletterSignup source={section.source ?? "home"} />
          </div>
        </section>
      );
    case "cta":
      return (
        <section
          className="rounded-[1.9rem] border border-line bg-[linear-gradient(135deg,rgba(209,0,52,0.05),rgba(138,143,0,0.04))] p-6 md:p-8"
          key={section.title}
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <h2 className="section-title text-teal-deep">{section.title}</h2>
              <p className="text-base leading-7 text-foreground/78">{section.body}</p>
            </div>
            <TrackedLink
              className="button-link primary"
              event={{
                name: "cta_click",
                params: {
                  cta_label: section.label,
                  cta_location: "cta_section",
                  cta_destination: section.href,
                  outbound: isOutboundHref(section.href),
                },
              }}
              href={section.href}
            >
              {section.label}
            </TrackedLink>
          </div>
        </section>
      );
  }
}

export function ContentPage({ page, siteContext, children, testimonials }: ContentPageProps) {
  const body = page.bodyRichtext;
  const hasMetrics = body.metrics.length > 0;
  const heroTitle = body.heroTitle?.trim() ? body.heroTitle : page.title;
  const heroCtas = body.heroCtas?.filter((cta) => cta.label && cta.href) ?? [];

  return (
    <div className="page-frame">
      <div className="site-shell">
        <div className={`hero-grid${hasMetrics ? "" : " hero-grid--single"}`}>
          <section className="site-panel hero-panel-warm rounded-[2rem] p-7 md:p-10">
            <div className="space-y-5">
              <span className="eyebrow">
                {siteContext.isGlobal ? "Global WIAL" : `${siteContext.tenant?.name} affiliate`}
              </span>
              <div className="space-y-4">
                <h1 className="max-w-4xl font-display text-3xl leading-none tracking-[-0.05em] text-teal-deep md:text-5xl">
                  {heroTitle}
                </h1>
                {body.heroIntro ? (
                  <p className="max-w-3xl whitespace-pre-line text-lg leading-8 text-foreground/82">
                    {body.heroIntro}
                  </p>
                ) : null}
              </div>
              <div className="flex flex-wrap gap-3">
                {heroCtas.length ? (
                  heroCtas.map((cta) => (
                    <TrackedLink
                      className={`button-link ${cta.variant}`}
                      event={{
                        name: "cta_click",
                        params: {
                          cta_label: cta.label,
                          cta_location: "hero",
                          cta_destination: cta.href,
                          outbound: isOutboundHref(cta.href),
                        },
                      }}
                      href={cta.href}
                      key={cta.label}
                    >
                      {cta.label}
                    </TrackedLink>
                  ))
                ) : (
                  <>
                    {page.slug !== "contact" ? (
                      <TrackedLink
                        className="button-link primary"
                        event={{
                          name: "cta_click",
                          params: {
                            cta_label: "Contact WIAL",
                            cta_location: "hero",
                            cta_destination: "/contact",
                          },
                        }}
                        href="/contact"
                      >
                        Contact WIAL
                      </TrackedLink>
                    ) : null}
                    {page.slug !== "clients" && page.slug !== "partners" ? (
                      <TrackedLink
                        className="button-link secondary"
                        event={{
                          name: "cta_click",
                          params: {
                            cta_label: "View our clients",
                            cta_location: "hero",
                            cta_destination: "/clients",
                          },
                        }}
                        href="/clients"
                      >
                        View our clients
                      </TrackedLink>
                    ) : null}
                  </>
                )}
              </div>
            </div>
          </section>

          {hasMetrics ? (
            <aside className="site-panel rounded-[2rem] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground/55">
                At a glance
              </p>
              <div className="mt-4 grid gap-3">
                {body.metrics.map((metric) => (
                  <article className="metric-card rounded-[1.35rem]" key={metric.label}>
                    <p className="metric-value text-teal-deep">{metric.value}</p>
                    <p className="mt-2 text-sm font-semibold uppercase tracking-[0.14em] text-foreground/60">
                      {metric.label}
                    </p>
                  </article>
                ))}
              </div>
            </aside>
          ) : null}
        </div>

        <div className="mt-6 grid gap-5">
          {body.sections.map((section) => renderSection(section, { testimonials }))}
          {children}
        </div>
      </div>
    </div>
  );
}

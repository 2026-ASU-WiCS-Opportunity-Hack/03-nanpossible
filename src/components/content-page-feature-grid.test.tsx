import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import pages from "@/content/pages.json";
import { renderSection } from "./content-page";
import type { ContentSection } from "@/lib/types";

const items = Array.from({ length: 8 }, (_, index) => ({
  title: `Story ${index + 1}`,
  body: "Body",
  href: `/better-world/story-${index + 1}`,
  label: "Read the story",
}));

function render(section: ContentSection) {
  return renderToStaticMarkup(<>{renderSection(section)}</>);
}

describe("feature_grid options (#177)", () => {
  it("keeps cards past collapseAfter behind a Read more disclosure", () => {
    const html = render({ type: "feature_grid", title: "Stories", items, collapseAfter: 6 });
    const [visible, collapsed] = html.split("<details");

    expect(visible).toContain("Story 6");
    expect(visible).not.toContain("Story 7");
    expect(collapsed).toContain("Read more (2 more)");
    expect(collapsed).toContain("Story 7");
    expect(collapsed).toContain("Story 8");
  });

  it("renders no disclosure when everything fits", () => {
    const html = render({ type: "feature_grid", title: "Stories", items, collapseAfter: 8 });
    expect(html).not.toContain("<details");
  });

  it("renders the intro and the section button", () => {
    const html = render({
      type: "feature_grid",
      title: "Support",
      intro: "Organizations may apply.",
      items: items.slice(0, 2),
      cta: { label: "Apply for support", href: "/better-world/nominate" },
    });
    expect(html).toContain("Organizations may apply.");
    expect(html).toContain('href="/better-world/nominate"');
    expect(html).toContain("Apply for support");
  });
});

describe("/better-world page structure (#177)", () => {
  const page = pages.find((entry) => entry.slug === "better-world");
  const sections = (page?.bodyRichtext.sections ?? []) as ContentSection[];
  const titles = sections.map((section) => ("title" in section ? section.title : section.type));

  it("orders the page Apply, Support and grants, Donate, Stories, WIAL Gives Back", () => {
    expect(titles).toEqual([
      "Apply for a Better World Fund grant today!",
      "Better World Fund pro bono support & grants",
      "Donate",
      "Contribute for as low as $25",
      "Better World stories",
      "WIAL Gives Back",
      "Share your Better World story",
    ]);
  });

  it("states the eligibility criteria and no longer invites public agencies", () => {
    const text = JSON.stringify(sections);
    expect(text).toContain("non-governmental, non-religious");
    expect(text).not.toContain("public agencies");
    expect(text).not.toContain("xxxx");
  });

  it("shows two rows of stories and keeps the giving levels off the page", () => {
    const stories = sections.find(
      (section) => section.type === "feature_grid" && section.title === "Better World stories",
    );
    expect(stories && "collapseAfter" in stories ? stories.collapseAfter : null).toBe(6);
    expect(titles).not.toContain("How your contribution helps");
  });
});

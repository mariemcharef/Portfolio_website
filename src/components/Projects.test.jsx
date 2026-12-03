import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import Projects from "./Projects.jsx";

afterEach(cleanup);

it("omits the Projects section when there are no project entries", () => {
  const { container } = render(
    <Projects data={{ kicker: "Side projects", title: "Projects", items: [] }} />,
  );

  expect(container.querySelector("section.band")).toBeNull();
});

it("renders entries without a destination as non-interactive content", () => {
  const { container } = render(
    <Projects
      data={{
        kicker: "Side projects",
        title: "Projects",
        items: [{ media: "", title: "Unlinked project", text: "A short description." }],
      }}
    />,
  );

  expect(container.querySelector("a")).toBeNull();
  expect(container.querySelector("h3")?.textContent).toBe("Unlinked project");
});

it("preserves the destination and new-tab behavior for linked projects", () => {
  const { container } = render(
    <Projects
      data={{
        kicker: "Side projects",
        title: "Projects",
        items: [{
          media: "",
          title: "Linked project",
          text: "A short description.",
          href: "https://example.com/project",
        }],
      }}
    />,
  );
  const link = container.querySelector("a");

  expect(link?.getAttribute("href")).toBe("https://example.com/project");
  expect(link?.getAttribute("target")).toBe("_blank");
  expect(link?.getAttribute("rel")).toBe("noreferrer");
});

it("shows a clear action for linked projects", () => {
  render(
    <Projects
      data={{
        kicker: "Side projects",
        title: "Projects",
        items: [{
          media: "",
          title: "Linked project",
          text: "A short description.",
          href: "https://example.com/project",
        }],
      }}
    />,
  );

  expect(screen.getByRole("link").textContent).toContain("View project");
});

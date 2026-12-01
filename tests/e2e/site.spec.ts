import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const isMobile = (name: string) => name === "mobile";

test("primary navigation reaches every section", async ({ page }, info) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("I still build software myself");
  for (const [label, path] of [["Work", "/work"], ["Builds", "/builds"], ["Writing", "/writing"], ["About", "/about"]]) {
    if (isMobile(info.project.name)) await page.getByRole("button", { name: "Open menu" }).click();
    await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: label, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${path}$`));
    // The current section is marked in the nav (on mobile the menu has closed again, so check the DOM).
    await expect(page.locator(`nav[aria-label="Primary"] a[href="${path}"][aria-current="page"]`).first()).toBeAttached();
  }
});

test("mobile menu opens, closes with Escape, and is hidden on desktop", async ({ page }, info) => {
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Open menu" });
  if (!isMobile(info.project.name)) {
    await expect(toggle).toBeHidden();
    return;
  }
  await toggle.click();
  await expect(page.locator("#mobile-nav")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#mobile-nav")).toBeHidden();
});

test("professional work and independent builds are separate", async ({ page }) => {
  await page.goto("/work");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Products I’ve led.");
  await expect(page.getByRole("link", { name: /From fragmented workflows/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Beyond the resume match score/ })).toHaveCount(0);
  await page.goto("/builds");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Things I build.");
  await expect(page.getByRole("link", { name: /Beyond the resume match score/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /From fragmented workflows/ })).toHaveCount(0);
});

test("work filters narrow the list", async ({ page }) => {
  await page.goto("/work");
  const cards = page.locator("article");
  const all = await cards.count();
  await page.getByRole("radio", { name: /^AI/ }).click();
  await expect(page.getByRole("link", { name: /Rethinking how software gets built/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Making complex healthcare interactions/ })).toHaveCount(0);
  expect(await cards.count()).toBeLessThan(all);
  await page.getByRole("radio", { name: /^All/ }).click();
  expect(await cards.count()).toBe(all);
});

test("decision library filters and deep links open the decision", async ({ page }) => {
  await page.goto("/work/decisions#rules-vs-llm");
  await expect(page.locator("details#rules-vs-llm")).toHaveAttribute("open", "");
  await expect(page.getByText("42 of the 48 rules")).toBeVisible();
  await page.getByRole("radio", { name: /^Reliability/ }).click();
  await expect(page.locator("details")).toHaveCount(1);
});

test("case study: sticky contents and shareable section links", async ({ page }, info) => {
  await page.goto("/work/gsat");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("From fragmented workflows to a unified platform.");
  await expect(page.getByText(/Illustrative reconstruction — not the actual production application/).first()).toBeVisible();
  const heading = page.locator("h2#designing-for-people-who-live-inside-the-product");
  await expect(heading).toBeAttached();
  if (!isMobile(info.project.name)) {
    await page.getByRole("navigation", { name: "On this page" }).getByRole("link", { name: /Designing for people/ }).click();
    await expect(page).toHaveURL(/#designing-for-people-who-live-inside-the-product$/);
  }
});

test("GSAT synthetic audit workspace: queue to case review to quality review", async ({ page }) => {
  await page.goto("/work/gsat");
  await page.getByRole("tab", { name: "Work queue" }).click();
  await page.getByRole("button", { name: "C-1042" }).click();
  await expect(page.getByRole("tab", { name: "Case review" })).toHaveAttribute("aria-selected", "true");
  await page.getByRole("tab", { name: "Quality review" }).click();
  await expect(page.getByRole("tab", { name: "Quality review" })).toHaveAttribute("aria-selected", "true");
});

test("JobJury demos: perspective switch and evaluation lab", async ({ page }) => {
  await page.goto("/builds/jobjury");
  await page.getByRole("radio", { name: "Hiring manager" }).click();
  await expect(page.getByRole("radio", { name: "Hiring manager" })).toHaveAttribute("aria-checked", "true");
  await expect(page.getByText("78%")).toBeVisible();
});

test("Moona scenario model responds to its assumptions", async ({ page }) => {
  await page.goto("/builds/moona");
  const chart = page.getByRole("img", { name: /Projection over/ });
  const before = await chart.getAttribute("aria-label");
  const years = page.getByRole("slider", { name: "Years" });
  await years.focus();
  await page.keyboard.press("ArrowRight");
  await expect(chart).not.toHaveAttribute("aria-label", before!);
});

test("writing page degrades gracefully without a feed", async ({ page }) => {
  await page.goto("/writing");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Things I find worth understanding.");
  await expect(page.locator("main")).not.toContainText("undefined");
});

test("unknown pages get the custom 404", async ({ page }) => {
  const res = await page.goto("/work/not-a-project");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("This page doesn’t exist.");
});

for (const path of ["/", "/work", "/work/gsat", "/work/aidlc", "/work/decisions", "/builds", "/builds/jobjury", "/builds/ib-builder", "/about", "/writing"]) {
  test(`no WCAG A/AA violations on ${path}`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    const summary = results.violations.map((v) => `${v.id}: ${v.nodes.length} × ${v.nodes[0]?.target.join(" ")}`);
    expect(summary).toEqual([]);
  });
}

// Dark mode: the same AA bar, with the device set to dark (the theme follows it until the visitor chooses).
for (const path of ["/", "/work", "/work/gsat", "/work/decisions", "/builds/jobjury", "/about"]) {
  test(`no WCAG A/AA violations on ${path} in dark mode`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(path);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    const summary = results.violations.map((v) => `${v.id}: ${v.nodes.length} × ${v.nodes[0]?.target.join(" ")}`);
    expect(summary).toEqual([]);
  });
}

test("theme toggle switches and remembers the choice", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.getByRole("button", { name: "Switch to light theme" })).toBeVisible();
});

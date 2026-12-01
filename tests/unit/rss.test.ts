import { afterEach, describe, expect, it, vi } from "vitest";
import { parseFeed } from "@/lib/rss";

const FEED = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>Example</title>
    <item>
      <title><![CDATA[Why match scores mislead]]></title>
      <link>https://example.substack.com/p/match-scores</link>
      <pubDate>Mon, 03 Nov 2025 14:00:00 GMT</pubDate>
      <description><![CDATA[<p>A short &amp; honest look at <b>keyword</b> matching.</p>]]></description>
      <enclosure url="https://substackcdn.com/image/a.jpg" type="image/jpeg" length="0"/>
    </item>
    <item>
      <title>No image, body only</title>
      <link>https://example.substack.com/p/second</link>
      <pubDate>not a date</pubDate>
      <content:encoded><![CDATA[<p>Body text</p><img src="https://substackcdn.com/image/b.png"/>]]></content:encoded>
    </item>
    <item>
      <title>Broken link is dropped</title>
      <link>javascript:alert(1)</link>
    </item>
  </channel>
</rss>`;

describe("parseFeed", () => {
  it("extracts title, link, ISO date, plain-text excerpt and image", () => {
    const [first] = parseFeed(FEED);
    expect(first).toEqual({
      title: "Why match scores mislead",
      url: "https://example.substack.com/p/match-scores",
      date: "2025-11-03T14:00:00.000Z",
      excerpt: "A short & honest look at keyword matching.",
      image: "https://substackcdn.com/image/a.jpg",
    });
  });

  it("falls back to body content and the first body image; tolerates bad dates", () => {
    const second = parseFeed(FEED)[1];
    expect(second.date).toBeNull();
    expect(second.excerpt).toBe("Body text");
    expect(second.image).toBe("https://substackcdn.com/image/b.png");
  });

  it("drops items without a usable http(s) link", () => {
    expect(parseFeed(FEED).map((p) => p.title)).not.toContain("Broken link is dropped");
  });

  it("handles a feed with a single item and an empty feed", () => {
    const one = FEED.replace(/<item>[\s\S]*<\/item>/, `<item><title>Only</title><link>https://x.dev/p</link></item>`);
    expect(parseFeed(one)).toHaveLength(1);
    expect(parseFeed(`<rss><channel></channel></rss>`)).toEqual([]);
  });
});

describe("getPosts", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.resetModules();
  });

  async function load() {
    return (await import("@/lib/rss")).getPosts();
  }

  it("reports unconfigured when no Substack URL is set, and never invents posts", async () => {
    vi.stubEnv("SUBSTACK_URL", "");
    vi.stubEnv("SUBSTACK_FEED_URL", "");
    expect(await load()).toEqual({ state: "unconfigured" });
  });

  it("returns an error state, not an exception, when the feed is down", async () => {
    vi.stubEnv("SUBSTACK_FEED_URL", "https://example.substack.com/feed");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("nope", { status: 503 })));
    expect(await load()).toEqual({ state: "error", message: "Feed responded 503" });
  });

  it("returns an error state when the request throws (timeout, DNS)", async () => {
    vi.stubEnv("SUBSTACK_FEED_URL", "https://example.substack.com/feed");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("timeout")));
    expect(await load()).toMatchObject({ state: "error" });
  });

  it("derives the feed URL from SUBSTACK_URL and parses posts", async () => {
    vi.stubEnv("SUBSTACK_FEED_URL", "");
    vi.stubEnv("SUBSTACK_URL", "https://example.substack.com/");
    const fetchMock = vi.fn().mockResolvedValue(new Response(FEED, { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    const res = await load();
    expect(fetchMock.mock.calls[0][0]).toBe("https://example.substack.com/feed");
    expect(res.state === "ok" && res.posts.length).toBe(2);
  });
});

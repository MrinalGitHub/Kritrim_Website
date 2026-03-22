/**
 * Server-side Open Graph metadata extraction for LinkedIn URLs.
 * Fetches the page HTML and parses og:title, og:description, og:image, and post text.
 */

interface OGMetadata {
  title: string;
  description: string;
  image: string | null;
  postText: string | null;
}

/**
 * Extract OG metadata from a LinkedIn URL.
 * Falls back gracefully if metadata is unavailable.
 */
export async function extractOGMetadata(url: string): Promise<OGMetadata> {
  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Accept: "text/html,application/xhtml+xml",
        "Accept-Language": "en-US,en;q=0.9",
      },
      redirect: "follow",
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const html = await response.text();

    // Extract OG tags
    const ogTitle = extractMetaContent(html, "og:title");
    const ogDescription = extractMetaContent(html, "og:description");
    const ogImage = extractMetaContent(html, "og:image");

    // Try to extract the actual post text from the page
    const postTextMatch = html.match(
      /data-test-id="main-feed-activity-card__commentary"[^>]*>([^<]+)/
    );
    const postText = postTextMatch ? decodeHtmlEntities(postTextMatch[1].trim()) : null;

    // Clean up the OG title — LinkedIn appends " | Author Name" to post titles
    let cleanTitle = ogTitle || "";
    // If the title is just hashtags, use the post text first sentence instead
    if (cleanTitle.startsWith("#") && postText) {
      // Use first sentence of post text as title
      const firstSentence = postText.split(/[.!?]/)[0]?.trim();
      if (firstSentence && firstSentence.length > 10) {
        cleanTitle = firstSentence;
      }
    }
    // Remove " | Author Name" suffix
    cleanTitle = cleanTitle.replace(/\s*\|\s*[^|]+$/, "").trim();

    // Use post text as description if OG description is empty
    const description = ogDescription || postText || "";

    return {
      title: cleanTitle || "LinkedIn Post",
      description: description,
      image: ogImage || null,
      postText: postText || null,
    };
  } catch (error) {
    console.error(`Failed to extract OG metadata from ${url}:`, error);
    return {
      title: "LinkedIn Post",
      description: "",
      image: null,
      postText: null,
    };
  }
}

function extractMetaContent(html: string, property: string): string {
  // Match both property="og:X" content="Y" and content="Y" property="og:X" patterns
  const patterns = [
    new RegExp(
      `<meta[^>]*property=["']${escapeRegex(property)}["'][^>]*content=["']([^"']*)["']`,
      "i"
    ),
    new RegExp(
      `<meta[^>]*content=["']([^"']*)["'][^>]*property=["']${escapeRegex(property)}["']`,
      "i"
    ),
  ];

  for (const pattern of patterns) {
    const match = html.match(pattern);
    if (match?.[1]) {
      return decodeHtmlEntities(match[1]);
    }
  }
  return "";
}

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&#x2F;/g, "/");
}

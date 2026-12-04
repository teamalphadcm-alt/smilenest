import "server-only";
import sanitizeHtml from "sanitize-html";

/* Everything the editor saves goes through here on the server, whatever
   the browser sent. Only the formatting the editor can produce survives;
   scripts, event handlers, inline styles (except text alignment) and
   iframes from anywhere but YouTube / Vimeo are removed. */

const ALIGN = [/^left$/, /^right$/, /^center$/, /^justify$/];

export function sanitizePostHtml(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: [
      "p", "br", "h2", "h3", "h4", "strong", "b", "em", "i", "u", "s", "a",
      "ul", "ol", "li", "blockquote", "hr", "code", "pre",
      "img", "figure", "figcaption",
      "table", "thead", "tbody", "tr", "th", "td", "colgroup", "col",
      "div", "iframe",
    ],
    allowedAttributes: {
      a: ["href", "target", "rel"],
      img: ["src", "alt", "title", "width", "height", "loading"],
      th: ["colspan", "rowspan", "colwidth"],
      td: ["colspan", "rowspan", "colwidth"],
      div: ["data-youtube-video"],
      iframe: ["src", "width", "height", "allowfullscreen", "allow", "title", "loading"],
      p: ["style"], h2: ["style"], h3: ["style"], h4: ["style"],
    },
    allowedStyles: { "*": { "text-align": ALIGN } },
    allowedSchemes: ["https", "http", "mailto", "tel"],
    allowedSchemesByTag: { img: ["https"], iframe: ["https"] },
    allowProtocolRelative: false,
    allowedIframeHostnames: ["www.youtube.com", "www.youtube-nocookie.com", "player.vimeo.com"],
    transformTags: {
      a: (tagName, attribs) => {
        const href = attribs.href ?? "#";
        const external = /^https?:\/\//i.test(href);
        const out: Record<string, string> = external
          ? { href, target: "_blank", rel: "noopener noreferrer nofollow" }
          : { href };
        return { tagName, attribs: out };
      },
      img: (tagName, attribs) => ({ tagName, attribs: { ...attribs, loading: "lazy" } }),
      iframe: (tagName, attribs) => ({ tagName, attribs: { ...attribs, loading: "lazy", title: attribs.title || "Embedded video" } }),
    },
    // Images may also be site-relative (/images/...) from the original posts.
    exclusiveFilter: (frame) => frame.tag === "img" && !frame.attribs.src,
  });
}

/** Plain text, e.g. for read-time and search. */
export function htmlToText(html: string) {
  return sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} }).replace(/\s+/g, " ").trim();
}

export function readingMinutes(html: string) {
  const words = htmlToText(html).split(" ").filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

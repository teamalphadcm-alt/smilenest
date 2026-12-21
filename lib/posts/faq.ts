/* Pulls question/answer pairs out of an article's "Frequently asked questions"
   section so they can be published as FAQPage structured data. */

const text = (html: string) =>
  html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();

/** Questions in a "Frequently asked questions" section (an H2, then H3 question + answer paragraphs). */
export function extractFaqs(html: string): { q: string; a: string }[] {
  const sections = html.split(/(?=<h2[\s>])/i);
  const faq = sections.find((sec) => /^<h2[^>]*>[^<]*(frequently asked|faqs?\b|common questions)/i.test(sec));
  if (!faq) return [];
  return faq
    .split(/(?=<h3[\s>])/i)
    .slice(1)
    .map((part) => {
      const m = part.match(/^<h3[^>]*>([\s\S]*?)<\/h3>([\s\S]*)$/i);
      return m ? { q: text(m[1]), a: text(m[2]) } : null;
    })
    .filter((f): f is { q: string; a: string } => !!f && f.q.length > 3 && f.a.length > 10);
}

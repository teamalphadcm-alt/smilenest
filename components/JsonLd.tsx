import { ldJson } from "@/lib/schema";

/** Prints schema.org JSON-LD. Pass one node, a list of nodes, or an @graph document. */
export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(data) }} />;
}

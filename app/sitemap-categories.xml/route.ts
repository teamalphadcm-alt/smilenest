import { childSitemapXml, xmlResponse } from "@/lib/sitemaps";

export const revalidate = 60;

export async function GET() {
  return xmlResponse(await childSitemapXml("categories"));
}

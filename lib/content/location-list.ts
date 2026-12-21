/* Light list of location landing pages (for menus and the footer). The
   full copy for each lives in lib/content/locations.ts — keep the two in
   step (the build fails if a slug here has no entry there). */
export const LOCATION_LINKS = [
  { slug: "whitefield", name: "Whitefield", href: "/dentist-in-whitefield" },
  { slug: "palm-meadows", name: "Palm Meadows", href: "/dentist-in-palm-meadows" },
  { slug: "varthur", name: "Varthur", href: "/dentist-in-varthur" },
  { slug: "brookefield", name: "Brookefield", href: "/dentist-in-brookefield" },
  { slug: "itpl", name: "ITPL", href: "/dentist-in-itpl" },
  { slug: "marathahalli", name: "Marathahalli", href: "/dentist-in-marathahalli" },
  { slug: "kadugodi", name: "Kadugodi", href: "/dentist-in-kadugodi" },
  { slug: "hope-farm", name: "Hope Farm", href: "/dentist-in-hope-farm" },
] as const;

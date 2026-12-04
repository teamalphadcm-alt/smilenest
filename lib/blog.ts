/* =====================================================================
   SMILENEST — ORIGINAL BLOG ARTICLES (seed data only)
   The live blog is now managed in the admin at /admin and stored in the
   database. This file is only used once, by `npm run db:seed`, to copy
   these first six articles into a new database. Editing it does NOT
   change the website — edit posts in the admin instead.
   ===================================================================== */

import type { PostSummary } from "@/lib/blog-types";

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "tip"; text: string };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  metaDescription: string;
  category: string;
  date: string; // YYYY-MM-DD
  readMins: number;
  author: string; // must match a doctor's name in lib/data.ts
  image: string;
  keywords: string[];
  related?: string[]; // service slugs to link to at the end of the article
  body: BlogBlock[];
};

const cover = (slug: string) => `/images/blog/${slug}.jpg`;

export const POSTS: BlogPost[] = [
  {
    slug: "how-often-should-you-visit-the-dentist",
    title: "How Often Should You Visit the Dentist? A Simple Guide for Families",
    excerpt:
      "Twice a year is the rule most people know — but is it right for you and your children? Here's how often to see a dentist, and why it matters.",
    metaDescription:
      "How often should you visit the dentist? A dentist in Whitefield, Bengaluru explains check-up schedules for children, adults and people with gum problems.",
    category: "Preventive Care",
    date: "2026-11-20",
    readMins: 4,
    author: "Dr. Moumita Chakraborty",
    image: cover("how-often-should-you-visit-the-dentist"),
    keywords: ["dental check-up", "how often visit dentist", "dentist Whitefield"],
    related: ["general-dentistry", "teeth-cleaning-polishing"],
    body: [
      { type: "p", text: "Most of us visit the dentist only when something hurts. By then, a small problem that could have been fixed in minutes has often grown into a root canal, a crown or an extraction. Regular check-ups are the simplest way to avoid that." },
      { type: "h2", text: "The short answer: every six months" },
      { type: "p", text: "For most healthy adults and children, a **check-up and professional cleaning every six months** is ideal. It gives your dentist the chance to catch cavities, gum inflammation and worn fillings early, while they are still easy and inexpensive to treat." },
      { type: "h2", text: "When you may need to come more often" },
      { type: "ul", items: [
        "You have gum disease or your gums bleed when you brush",
        "You have diabetes, are pregnant or smoke",
        "You wear braces, implants or dentures",
        "You get cavities frequently",
        "You have a dry mouth because of medication",
      ] },
      { type: "p", text: "In these cases we may suggest a visit every three to four months so we can keep problems firmly under control." },
      { type: "h2", text: "What about children?" },
      { type: "p", text: "Your child's first dental visit should happen by their **first birthday**, or within six months of the first tooth appearing. After that, a check-up every six months helps prevent cavities, guides healthy habits and — just as importantly — teaches children that the dentist is a friendly place." },
      { type: "h2", text: "What happens at a routine check-up?" },
      { type: "ul", items: [
        "A careful look at every tooth, your gums, tongue and cheeks",
        "X-rays if needed, to spot hidden decay between teeth",
        "Scaling and polishing to remove tartar and stains",
        "Personal advice on brushing, flossing and diet",
      ] },
      { type: "tip", text: "Set a reminder on your phone for six months after every visit. It is the easiest way to never miss a check-up." },
      { type: "p", text: "At SmileNest in Whitefield we're open seven days a week, 10 AM to 8 PM, so it's easy to fit a check-up around school and work. Book online, call or WhatsApp us on +91 90364 27576." },
    ],
  },
  {
    slug: "dental-implants-vs-bridges-vs-dentures",
    title: "Dental Implants vs Bridges vs Dentures: Which Is Right for You?",
    excerpt:
      "Missing a tooth? Compare the three main ways to replace it — how they work, how long they last and who each one suits best.",
    metaDescription:
      "Dental implants vs bridges vs dentures — a prosthodontist in Whitefield, Bengaluru compares cost, comfort, lifespan and suitability to help you choose.",
    category: "Implants & Restorations",
    date: "2026-11-05",
    readMins: 6,
    author: "Dr. Moumita Chakraborty",
    image: cover("dental-implants-vs-bridges-vs-dentures"),
    keywords: ["dental implants Whitefield", "implant vs bridge", "dentures Bengaluru"],
    related: ["dental-implants", "crowns-and-bridges", "dentures"],
    body: [
      { type: "p", text: "A missing tooth is more than a gap in your smile. Over time, neighbouring teeth drift, your bite changes and the jawbone where the tooth used to be slowly shrinks. Replacing it protects the rest of your mouth. There are three main options." },
      { type: "h2", text: "1. Dental implants" },
      { type: "p", text: "An implant is a small titanium post placed in the jawbone that acts as a new tooth root. A crown is fitted on top. **It is the closest thing to a natural tooth** — it doesn't rely on neighbouring teeth and it helps preserve the bone." },
      { type: "ul", items: [
        "Best for: healthy adults with enough bone, replacing one or more teeth",
        "Lifespan: many years, often a lifetime with good care",
        "Consider: takes a few months in total; needs minor surgery",
      ] },
      { type: "h2", text: "2. Bridges" },
      { type: "p", text: "A bridge uses the teeth on either side of the gap as supports, with a false tooth in between. It's fixed in place and quicker than an implant, but the supporting teeth need to be trimmed to hold crowns." },
      { type: "ul", items: [
        "Best for: gaps where the neighbouring teeth already need crowns",
        "Lifespan: commonly 10–15 years",
        "Consider: the supporting teeth must be strong and healthy",
      ] },
      { type: "h2", text: "3. Dentures" },
      { type: "p", text: "Dentures are removable replacements for several or all teeth. Modern dentures look far more natural than they used to, and **implant-supported dentures** can clip onto two to four implants so they don't move when you eat or talk." },
      { type: "ul", items: [
        "Best for: replacing many teeth, or when surgery isn't suitable",
        "Lifespan: 5–10 years, with relines as gums change",
        "Consider: removable; may need adhesive unless implant-supported",
      ] },
      { type: "tip", text: "There's no single 'best' option — only the best option for your mouth, health and budget. A consultation with X-rays is the only way to know for sure." },
      { type: "p", text: "At SmileNest, Dr. Moumita Chakraborty, Maxillofacial Prosthodontist and Oral Implantologist, will walk you through every option honestly — including cost and timelines — before you decide." },
    ],
  },
  {
    slug: "root-canal-myths",
    title: "5 Root Canal Myths That Stop People Getting the Treatment They Need",
    excerpt:
      "Is a root canal really that painful? Does it make you ill? We separate root canal facts from fiction.",
    metaDescription:
      "Is root canal treatment painful? A Whitefield dentist busts five common root canal myths and explains what painless modern RCT really feels like.",
    category: "Treatments",
    date: "2026-10-22",
    readMins: 4,
    author: "Dr. Urvashi Singh",
    image: cover("root-canal-myths"),
    keywords: ["root canal Whitefield", "painless root canal", "RCT Bengaluru"],
    related: ["root-canal-treatment", "crowns-and-bridges"],
    body: [
      { type: "p", text: "Few words make people more nervous at the dentist than 'root canal'. Yet modern root canal treatment is comfortable, predictable and one of the best ways to save a natural tooth. Here are five myths we hear every week." },
      { type: "h2", text: "Myth 1: Root canals are very painful" },
      { type: "p", text: "**The pain comes from the infection, not the treatment.** With proper local anaesthesia, most patients say a root canal feels much like getting a filling — and they leave with the toothache gone." },
      { type: "h2", text: "Myth 2: It's better to just pull the tooth" },
      { type: "p", text: "Keeping your natural tooth is almost always better. An extraction leaves a gap that then needs an implant or bridge — which takes longer and usually costs more." },
      { type: "h2", text: "Myth 3: A root canal takes many visits" },
      { type: "p", text: "Many root canals are completed in one or two visits. Complex or badly infected teeth may need a little longer." },
      { type: "h2", text: "Myth 4: If the pain stops, I don't need treatment" },
      { type: "p", text: "Pain sometimes fades because the nerve inside the tooth has died — but the infection is still there and can spread to the bone. Always get it checked." },
      { type: "h2", text: "Myth 5: The tooth will be fine without a crown" },
      { type: "p", text: "A root-canal-treated back tooth becomes more brittle. A crown protects it from cracking so it lasts for many years." },
      { type: "tip", text: "Signs you may need a root canal: lingering pain with hot or cold, pain when biting, a swollen gum or pimple near a tooth, or a tooth that has darkened." },
      { type: "p", text: "If you have any of these signs, call SmileNest in Whitefield on +91 90364 27576. We'll see you quickly and get you out of pain." },
    ],
  },
  {
    slug: "childs-first-dental-visit",
    title: "Your Child's First Dental Visit: What to Expect and How to Prepare",
    excerpt:
      "When should your child first see a dentist, and how do you make it a happy experience? A practical guide for parents.",
    metaDescription:
      "When should your child first visit the dentist? Tips from a kids-friendly dental clinic in Whitefield, Bengaluru on preparing for a happy, fear-free first visit.",
    category: "Kids' Dental Care",
    date: "2026-10-08",
    readMins: 5,
    author: "Dr. Moumita Chakraborty",
    image: cover("childs-first-dental-visit"),
    keywords: ["kids dentist Whitefield", "pediatric dentist Bengaluru", "child first dental visit"],
    related: ["pediatric-dentistry", "general-dentistry"],
    body: [
      { type: "p", text: "A child's first dental visit sets the tone for a lifetime. When it's calm and positive, children grow up seeing the dentist as a friend — not something to fear." },
      { type: "h2", text: "When should the first visit happen?" },
      { type: "p", text: "By your child's **first birthday**, or within six months of their first tooth. Early visits are short and gentle, and they help us spot problems like early decay before they hurt." },
      { type: "h2", text: "How to prepare your child" },
      { type: "ul", items: [
        "Keep it positive — avoid words like 'hurt', 'needle' or 'pain'",
        "Read a picture book or play 'dentist' with a toothbrush at home",
        "Book a morning slot when your child is fresh and rested",
        "Bring a favourite toy or comfort item",
        "Stay calm yourself — children pick up on your feelings",
      ] },
      { type: "h2", text: "What happens during the visit?" },
      { type: "p", text: "We start by letting your child get comfortable — sitting in the chair, meeting the team and seeing the 'tooth counter'. Then we gently check their teeth and gums, sometimes with your child sitting on your lap. We'll share tips on brushing, fluoride and healthy snacks." },
      { type: "h2", text: "Habits that protect little teeth" },
      { type: "ul", items: [
        "Brush twice a day with a rice-grain smear of fluoride toothpaste (pea-sized from age 3)",
        "Avoid putting your child to bed with a bottle of milk or juice",
        "Limit sticky sweets and sugary drinks between meals",
        "Help with brushing until about age 7–8",
      ] },
      { type: "tip", text: "Praise bravery, not perfection. A sticker and a 'well done' after the visit go a long way." },
      { type: "p", text: "SmileNest was designed to feel like home, not a hospital — which is exactly why so many Whitefield families trust us with their children's first visits." },
    ],
  },
  {
    slug: "bleeding-gums-causes-and-treatment",
    title: "Bleeding Gums: Causes, Warning Signs and When to See a Dentist",
    excerpt:
      "Pink in the sink when you brush? Bleeding gums are common — but they're not normal. Here's what they mean and how to fix them.",
    metaDescription:
      "Why do gums bleed? A periodontist in Whitefield, Bengaluru explains the causes of bleeding gums, the warning signs of gum disease and how it's treated.",
    category: "Gum Health",
    date: "2026-09-24",
    readMins: 5,
    author: "Dr. Urvashi Singh",
    image: cover("bleeding-gums-causes-and-treatment"),
    keywords: ["bleeding gums treatment", "gum disease Whitefield", "periodontist Bengaluru"],
    related: ["periodontics", "teeth-cleaning-polishing", "laser-dentistry"],
    body: [
      { type: "p", text: "If your gums bleed when you brush or floss, you're not alone — but it is your body's early warning sign of gum inflammation. The good news: caught early, it's completely reversible." },
      { type: "h2", text: "What causes bleeding gums?" },
      { type: "ul", items: [
        "**Plaque and tartar** along the gum line — the most common cause",
        "Brushing too hard or using a hard-bristled brush",
        "Hormonal changes during pregnancy",
        "Diabetes, smoking and some medications",
        "Vitamin C or K deficiency (less common)",
      ] },
      { type: "h2", text: "Gingivitis vs periodontitis" },
      { type: "p", text: "**Gingivitis** is early, reversible inflammation of the gums. If it isn't treated, it can progress to **periodontitis**, where the bone that holds teeth in place starts to break down. That can lead to gum recession, loose teeth and eventually tooth loss." },
      { type: "h2", text: "Warning signs to watch for" },
      { type: "ul", items: [
        "Red, swollen or tender gums",
        "Persistent bad breath",
        "Gums pulling away from the teeth",
        "Teeth that feel loose or look longer",
        "Pus between the teeth and gums",
      ] },
      { type: "h2", text: "How bleeding gums are treated" },
      { type: "p", text: "Most cases start with a professional **scaling and polishing** to remove tartar. Deeper problems may need root planing, laser-assisted gum treatment, or gum surgery and bone grafting in advanced cases." },
      { type: "tip", text: "Don't stop brushing because your gums bleed — that makes it worse. Brush gently with a soft brush twice a day and floss once a day, and book a check-up." },
      { type: "p", text: "Dr. Urvashi Singh, Periodontist and Dental Laser Specialist at SmileNest, treats gum disease at every stage — often with laser techniques that mean less discomfort and faster healing." },
    ],
  },
  {
    slug: "laser-dentistry-benefits",
    title: "What Is Laser Dentistry? Benefits, Treatments and What It Feels Like",
    excerpt:
      "Less bleeding, fewer stitches and faster healing. Here's how dental lasers are making treatment gentler.",
    metaDescription:
      "What is laser dentistry? A Dental Laser Specialist in Whitefield, Bengaluru explains laser gum treatment, laser whitening and the benefits of laser dental care.",
    category: "Treatments",
    date: "2026-09-10",
    readMins: 4,
    author: "Dr. Urvashi Singh",
    image: cover("laser-dentistry-benefits"),
    keywords: ["laser dentistry Whitefield", "laser gum treatment", "laser teeth whitening Bengaluru"],
    related: ["laser-dentistry", "periodontics", "teeth-whitening"],
    body: [
      { type: "p", text: "Laser dentistry uses a focused beam of light to treat gums and other soft tissue with remarkable precision. For many procedures, it means a gentler experience and quicker recovery." },
      { type: "h2", text: "What can a dental laser treat?" },
      { type: "ul", items: [
        "Gum disease — removing infected tissue from gum pockets",
        "Gum contouring for a 'gummy' or uneven smile",
        "Frenectomy (tongue-tie or lip-tie release)",
        "Mouth ulcers and minor soft-tissue lesions",
        "Laser teeth whitening",
      ] },
      { type: "h2", text: "The benefits" },
      { type: "ul", items: [
        "**Minimal bleeding** — the laser seals blood vessels as it works",
        "**Fewer or no stitches** in many procedures",
        "**Less swelling and discomfort** afterwards",
        "**Faster healing**, with a lower risk of infection",
        "Often less need for anaesthesia",
      ] },
      { type: "h2", text: "What does it feel like?" },
      { type: "p", text: "Most patients feel a light warmth or a gentle tapping sensation. You'll wear protective glasses, and most people return to normal activities the same day." },
      { type: "tip", text: "Lasers aren't right for every treatment. A specialist will tell you honestly whether a laser or a traditional approach will give you the best result." },
      { type: "p", text: "At SmileNest, laser procedures are performed by Dr. Urvashi Singh, Periodontist and Dental Laser Specialist, who specialises in atraumatic laser surgery." },
    ],
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);

/** Posts newest first */
export const SORTED_POSTS = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));

export { formatDate } from "@/lib/blog-types";

/** Card-ready summary of a static post. */
export const toSummary = (p: BlogPost): PostSummary => ({
  slug: p.slug,
  title: p.title,
  excerpt: p.excerpt,
  category: p.category,
  image: p.image,
  imageAlt: p.title,
  date: p.date,
  readMins: p.readMins,
  author: p.author,
});

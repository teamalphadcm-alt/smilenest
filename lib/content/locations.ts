import type { Location } from "@/lib/content/types";

/* Location landing pages — one entry per area, rendered at /dentist-in-<slug>.
   To add an area, add an entry here. All copy below is SEO-DRAFT — review with the clinic. */

export const LOCATIONS: Location[] = [
  // SEO-DRAFT: review with clinic
  {
    slug: "palm-meadows",
    name: "Palm Meadows",
    title: "Dentist near Palm Meadows, Whitefield, Bengaluru",
    metaDescription:
      "Need a dentist near Palm Meadows? SmileNest is on Borewell Road at Nallurhalli Circle, a short drive away. Family and specialist dental care, open 7 days.",
    sub: "A neighbourhood dental clinic on Borewell Road at Nallurhalli Circle — a few minutes from Palm Meadows and open every day.",
    intro: [
      "If you live in or around Palm Meadows, SmileNest Dental Clinic is right in your neighbourhood — a dentist near Palm Meadows on Borewell Road, beside Union Bank at Nallurhalli Circle. Because the clinic sits so close to home, a routine check-up, a cleaning or a follow-up review can fit into a short break in your day instead of taking up an afternoon of driving across Whitefield.",
      "Being nearby matters more than people expect. Treatments such as root canals, gum care or braces adjustments usually need several visits, and a clinic a few minutes away makes it far easier to keep every appointment. Parents can bring children in straight after school, and older family members can come for their reviews without a long trip through peak-hour traffic.",
      "Our two specialist dentists, Dr. Moumita Chakraborty (prosthodontist and implantologist) and Dr. Urvashi Singh (periodontist and laser specialist), both see patients at this one location. That means the team that knows your dental history is the same whether you drop in on a weekday evening or a Sunday morning. Call or WhatsApp us to choose a time that works for your household.",
    ],
    distance: "Roughly 1–2 km from most of Palm Meadows — a short drive or auto ride of about 5–10 minutes outside peak hours",
    directions: [
      "From your gate in Palm Meadows, head towards Nallurhalli Circle.",
      "At the circle, take Borewell Road.",
      "Look for Swathi Sapphire Commercial Complex beside Union Bank — SmileNest is on the 2nd floor.",
      "For the quickest route from your street, open the Google Maps link on this page before you leave.",
    ],
    landmarks: ["Nallurhalli Circle", "Union Bank, next to the clinic building", "Nallurhalli metro station (Purple Line)"],
    roads: ["Borewell Road", "Whitefield–Varthur Road", "Whitefield Main Road"],
    servicesNote:
      "Living this close makes preventive care easy to keep up with, so six-monthly cleanings, children's check-ups and early treatment of gum problems are what most Palm Meadows families visit us for. When a tooth does need a root canal, the short trip makes a multi-visit schedule much simpler to manage.",
    services: ["general-dentistry", "teeth-cleaning-polishing", "pediatric-dentistry", "periodontics", "root-canal-treatment"],
    faqs: [
      {
        q: "How far is SmileNest from Palm Meadows?",
        a: "The clinic is in the same neighbourhood, on Borewell Road at Nallurhalli Circle. From most parts of Palm Meadows it is a short drive or auto ride — roughly 5–10 minutes outside peak traffic.",
      },
      {
        q: "How do I find the clinic building?",
        a: "Look for Swathi Sapphire Commercial Complex on Borewell Road, beside Union Bank. SmileNest Dental Clinic is on the 2nd floor of the complex.",
      },
      {
        q: "Can everyone in my family see the same dentists?",
        a: "Yes. We treat children, adults and seniors, so parents, kids and grandparents from Palm Meadows can all be looked after by the same small team at one clinic.",
      },
      {
        q: "Is the clinic open on weekends?",
        a: "Yes — SmileNest is open Monday to Sunday, 10 AM to 8 PM, so you can book a Saturday or Sunday visit if weekdays are busy.",
      },
      {
        q: "How do I book an appointment from Palm Meadows?",
        a: "Call or WhatsApp +91 90364 27576, or send your details through our contact page. If you have pain or swelling, mention it so we can try to see you sooner.",
      },
    ],
  },

  // SEO-DRAFT: review with clinic
  {
    slug: "varthur",
    name: "Varthur",
    title: "Dentist near Varthur, Whitefield, Bengaluru",
    metaDescription:
      "Family dentist near Varthur for kids' check-ups, braces, cleanings and root canals. SmileNest, Nallurhalli Circle, Whitefield. Open 7 days, 10 AM–8 PM.",
    sub: "Family dental care for Varthur households — children's check-ups, braces and everyday treatment, seven days a week.",
    intro: [
      "Families in Varthur looking for a dentist near Varthur often want one clinic that can see everyone, from a toddler's first visit to a grandparent's denture review. SmileNest Dental Clinic is a short drive towards Whitefield, at Nallurhalli Circle on Borewell Road, and our team looks after patients of every age under one roof, so you don't have to juggle different clinics for different family members.",
      "Children tend to cope better with dental visits when they are calm, short and regular. We explain each step in simple words, begin with gentle check-ups, and talk parents through brushing habits, fluoride and fissure sealants that can help protect young teeth. For older children and teenagers, we can also assess whether braces may be worth considering as their teeth come in.",
      "Because the clinic is open every day from 10 AM to 8 PM, school timings and office hours don't have to clash with dental appointments. Many Varthur parents prefer a weekend slot so that two or three family members can be seen in a single trip. Tell us when you call how many people are coming and we will try to arrange the visits together.",
    ],
    distance: "About 5–7 km — roughly 15–25 minutes by car outside peak hours, depending on where in Varthur you start",
    directions: [
      "From Varthur, take the road north towards Whitefield.",
      "Follow the route to Nallurhalli Circle.",
      "Turn onto Borewell Road and look for Swathi Sapphire Commercial Complex beside Union Bank.",
      "The clinic is on the 2nd floor — check our Google Maps link for live traffic before you set out.",
    ],
    landmarks: ["Varthur Lake", "Varthur Kodi junction", "Nallurhalli Circle"],
    roads: ["Varthur Road", "Whitefield–Varthur Road", "Borewell Road"],
    servicesNote:
      "Most Varthur families come to us for children's dentistry, routine check-ups and cleanings, and orthodontic assessments for growing teeth. Finding a cavity early in a child usually means simpler treatment, which makes regular six-monthly visits worth the short drive.",
    services: ["pediatric-dentistry", "general-dentistry", "teeth-cleaning-polishing", "orthodontics", "root-canal-treatment"],
    faqs: [
      {
        q: "How long does it take to reach SmileNest from Varthur?",
        a: "Roughly 15–25 minutes by car outside peak hours, depending on where in Varthur you start and on traffic. Our Google Maps link shows the live route.",
      },
      {
        q: "Do you see young children from Varthur?",
        a: "Yes. We see children from their first teeth onwards. A first dental visit is generally advised by the first birthday, or within six months of the first tooth appearing.",
      },
      {
        q: "Can we book appointments for the whole family on one day?",
        a: "Call or WhatsApp us with the number of people and the treatment each person needs, and we will try to arrange back-to-back slots on the same day.",
      },
      {
        q: "Are you open on Sundays?",
        a: "Yes. The clinic is open every day of the week, including Saturday and Sunday, from 10 AM to 8 PM.",
      },
      {
        q: "Where exactly is the clinic?",
        a: "On the 2nd floor of Swathi Sapphire Commercial Complex, Borewell Road, beside Union Bank, at Palm Meadows, Nallurhalli Circle, Whitefield, Bengaluru 560066.",
      },
    ],
  },

  // SEO-DRAFT: review with clinic
  {
    slug: "brookefield",
    name: "Brookefield",
    title: "Dentist near Brookefield, Whitefield, Bengaluru",
    metaDescription:
      "Dentist near Brookefield for dental implants, dentures, crowns and gum care, with a prosthodontist on the team. SmileNest, Whitefield. Open 7 days a week.",
    sub: "Implants, dentures and restorative care for Brookefield families and seniors, planned by a specialist prosthodontist.",
    intro: [
      "For many households in Brookefield, dental needs change with age — a missing back tooth, a denture that no longer fits well, or worn teeth that make chewing uncomfortable. If you are searching for a dentist near Brookefield who can plan these treatments carefully, SmileNest Dental Clinic at Nallurhalli Circle, Whitefield, is a short drive east, on Borewell Road beside Union Bank.",
      "Replacing missing teeth is the main focus of our prosthodontist and implantologist, Dr. Moumita Chakraborty. She examines your gums and jawbone, explains whether an implant, a bridge or a denture suits your situation, and walks you through how many visits each option usually takes. You get a clear picture of the choices first, so you can decide in your own time.",
      "Older patients often value unhurried appointments and plain explanations. Before any procedure we review your medical history and the medicines you take, and family members are welcome to sit in on the consultation to help with decisions and with aftercare at home. Our periodontist, Dr. Urvashi Singh, also checks gum health, which matters for anyone planning implants or new dentures.",
    ],
    distance: "About 4–6 km — roughly 15–20 minutes by car outside peak hours",
    directions: [
      "From Brookefield, take ITPL Main Road heading towards Whitefield.",
      "Continue towards Nallurhalli and make your way to Nallurhalli Circle.",
      "Take Borewell Road and look for Swathi Sapphire Commercial Complex beside Union Bank — the clinic is on the 2nd floor.",
      "Open our Google Maps link before leaving to check traffic along the way.",
    ],
    landmarks: ["Brookefield Mall", "Kundalahalli Gate", "Kundalahalli metro station (Purple Line)", "Kundalahalli Lake"],
    roads: ["ITPL Main Road", "Whitefield Main Road", "Borewell Road"],
    servicesNote:
      "Brookefield has many long-settled families, and the treatments they ask us about most are dentures, implants, crowns and bridges, and complete rebuilding of a worn bite. Healthy gums are the foundation for all of these, so gum assessment is part of every restorative plan.",
    services: ["dentures", "dental-implants", "crowns-and-bridges", "full-mouth-rehabilitation", "periodontics"],
    faqs: [
      {
        q: "How do I get to SmileNest from Brookefield?",
        a: "Take ITPL Main Road towards Whitefield and head to Nallurhalli Circle, then Borewell Road. It is about 4–6 km, roughly 15–20 minutes by car outside peak hours.",
      },
      {
        q: "Do you make dentures for elderly patients?",
        a: "Yes. Dr. Moumita Chakraborty, our prosthodontist, plans complete and partial dentures. Several appointments are usually needed for impressions, a trial fitting and adjustments.",
      },
      {
        q: "Are dental implants possible for older adults?",
        a: "Age alone is not usually the deciding factor. General health, gum health and the amount of bone available matter more, and a consultation with X-rays helps work out whether implants are suitable.",
      },
      {
        q: "Can a family member come with an elderly parent?",
        a: "Yes. Family members are welcome to join the consultation, ask questions and note down the aftercare instructions.",
      },
      {
        q: "When can I book a visit from Brookefield?",
        a: "Any day of the week, 10 AM to 8 PM. Call or WhatsApp +91 90364 27576 to choose a time.",
      },
    ],
  },

  // SEO-DRAFT: review with clinic
  {
    slug: "itpl",
    name: "ITPL",
    title: "Dentist near ITPL, Whitefield, Bengaluru",
    metaDescription:
      "Dentist near ITPL, open until 8 PM daily incl. weekends. Check-ups, root canals, whitening and braces at SmileNest, Nallurhalli Circle, Whitefield.",
    sub: "A specialist-led dental clinic a short ride from ITPL — open until 8 PM on weekdays and all weekend.",
    intro: [
      "If you work at ITPL or one of the offices around it, finding a dentist near ITPL who fits around meetings, sprints and shift timings is often the hardest part of getting treatment done. SmileNest Dental Clinic is a short ride from the tech park, at Nallurhalli Circle on Borewell Road, and stays open until 8 PM every day of the week.",
      "Many professionals put off a toothache or a chipped filling until it turns urgent. A short evening appointment for a check-up, scaling or consultation is often enough to spot a problem early. We explain what needs attention now and what can safely be planned for later, so the number of visits doesn't come as a surprise in the middle of a busy quarter.",
      "Weekend slots suit longer treatments such as root canals, smile corrections or teeth whitening, when you would rather not rush back to your desk afterwards. If you are new to Whitefield and haven't found a regular dentist yet, a routine check-up is a simple way to start. Call or WhatsApp from the office to check available times before you set off.",
    ],
    distance: "About 2–4 km — roughly 10–15 minutes by car or auto outside peak hours",
    directions: [
      "From ITPL, head along Whitefield Main Road towards Nallurhalli.",
      "Make your way to Nallurhalli Circle and turn onto Borewell Road.",
      "Look for Swathi Sapphire Commercial Complex beside Union Bank; the clinic is on the 2nd floor.",
      "Coming by metro? Nallurhalli is the nearest Purple Line station by name — check the onward route from the station on Google Maps.",
    ],
    landmarks: ["International Tech Park Bangalore (ITPL)", "EPIP Zone", "Pattandur Agrahara metro station (Purple Line)", "Nallurhalli metro station (Purple Line)"],
    roads: ["ITPL Main Road", "Whitefield Main Road", "Borewell Road"],
    servicesNote:
      "Working professionals around ITPL most often book cleanings, root canals that have been put off, and cosmetic treatments such as whitening before a big event. Laser-assisted options can suit some gum procedures, and the dentist will tell you if they apply to your case.",
    services: ["root-canal-treatment", "teeth-cleaning-polishing", "teeth-whitening", "cosmetic-dentistry", "orthodontics", "laser-dentistry"],
    faqs: [
      {
        q: "Can I visit after office hours?",
        a: "Yes. SmileNest is open until 8 PM, Monday to Sunday, so evening appointments after work are possible. Booking ahead helps us hold a slot that suits you.",
      },
      {
        q: "How far is the clinic from ITPL?",
        a: "About 2–4 km — roughly 10–15 minutes by car or auto outside peak hours. Traffic around the tech park can be heavy at shift changes, so allow extra time.",
      },
      {
        q: "Can I get there by metro?",
        a: "The Purple Line runs along Whitefield Main Road, and Nallurhalli is the nearest station by name. Check on Google Maps how far the station is from the clinic and whether to walk or take an auto.",
      },
      {
        q: "Which treatments can be done in a single visit?",
        a: "Check-ups, cleaning and polishing, many fillings and in-clinic whitening can often be done in one appointment. Root canals, crowns, braces and implants usually need more visits — the dentist will confirm after examining you.",
      },
      {
        q: "How do I book from the office?",
        a: "WhatsApp or call +91 90364 27576 with your preferred day and time, or use the contact form on our website.",
      },
    ],
  },

  // SEO-DRAFT: review with clinic
  {
    slug: "marathahalli",
    name: "Marathahalli",
    title: "Dentist near Marathahalli & Outer Ring Road",
    metaDescription:
      "Dentist near Marathahalli for ORR commuters: implants, braces, crowns, root canals and wisdom teeth at SmileNest, Whitefield. Open daily until 8 PM.",
    sub: "For Marathahalli residents and Outer Ring Road commuters who want specialist dental care on the way towards Whitefield.",
    intro: [
      "For people who live in Marathahalli or commute along the Outer Ring Road, a dentist near Marathahalli that also sits on the route towards Whitefield can be easier to fit in than a clinic in the middle of city traffic. SmileNest Dental Clinic is at Nallurhalli Circle on Borewell Road, east of Marathahalli, and is open every day until 8 PM.",
      "Planned treatments like dental implants, braces or crowns usually involve a series of appointments over several weeks or months. Choosing a clinic along your regular commute — rather than one that needs a separate trip — makes it more realistic to attend every review and finish the treatment as planned, which matters for the final result. Skipped reviews are one of the most common reasons long treatments drag on.",
      "Both of our dentists hold MDS specialist degrees. Dr. Moumita Chakraborty handles implants, crowns and replacement teeth, while Dr. Urvashi Singh manages gum treatment and laser procedures. If you need a wisdom tooth assessed or want a second opinion on a plan you have already been given, bring along any existing X-rays and reports so we can review them with you.",
    ],
    distance: "About 8–11 km — roughly 25–40 minutes by car, depending heavily on traffic",
    directions: [
      "From Marathahalli, take ITPL Main Road via Kundalahalli Gate towards Whitefield.",
      "Continue towards Nallurhalli and make your way to Nallurhalli Circle.",
      "Turn onto Borewell Road — Swathi Sapphire Commercial Complex is beside Union Bank, with the clinic on the 2nd floor.",
      "Traffic on the Outer Ring Road and ITPL Main Road varies a lot by hour, so check Google Maps before leaving.",
    ],
    landmarks: ["Marathahalli Bridge", "Kundalahalli Gate", "Kundalahalli metro station (Purple Line)"],
    roads: ["Outer Ring Road", "ITPL Main Road", "Whitefield Main Road", "Borewell Road"],
    servicesNote:
      "Marathahalli patients most often travel to us for longer, planned treatments — implants, braces, crowns and bridges — along with root canals and wisdom tooth removal. Because these need several visits, we try to schedule them at times that line up with your commute.",
    services: ["dental-implants", "orthodontics", "crowns-and-bridges", "root-canal-treatment", "oral-surgery"],
    faqs: [
      {
        q: "How long is the drive from Marathahalli?",
        a: "About 8–11 km, which usually takes 25–40 minutes by car. Peak-hour traffic on the Outer Ring Road and ITPL Main Road can add to that, so check the live route first.",
      },
      {
        q: "Can I book an appointment on my way home from work?",
        a: "Yes. The clinic is open until 8 PM every day, so an early-evening slot on your way back towards Whitefield is often possible. Book ahead to secure a time.",
      },
      {
        q: "Can you give a second opinion on a treatment plan?",
        a: "Yes. Bring any X-rays, scans or written plans you already have, and the dentist will examine you and explain the options in plain language.",
      },
      {
        q: "Do you remove wisdom teeth?",
        a: "Yes, wisdom tooth assessment and removal are part of our oral surgery care. An X-ray helps the dentist judge the tooth's position before advising on removal.",
      },
      {
        q: "How do I find the clinic when I arrive?",
        a: "Look for Swathi Sapphire Commercial Complex on Borewell Road, beside Union Bank, at Nallurhalli Circle. SmileNest is on the 2nd floor.",
      },
    ],
  },

  // SEO-DRAFT: review with clinic
  {
    slug: "kadugodi",
    name: "Kadugodi",
    title: "Dentist near Kadugodi, Whitefield, Bengaluru",
    metaDescription:
      "Dentist near Kadugodi, a short drive from Whitefield metro and railway stations. Check-ups, root canals, extractions and dentures. SmileNest, open 7 days.",
    sub: "A short drive from Kadugodi, with the Whitefield (Kadugodi) metro station and Whitefield railway station close by.",
    intro: [
      "Kadugodi is a well-connected part of Whitefield, with the Purple Line's Whitefield (Kadugodi) terminus and Whitefield railway station both nearby. If you are looking for a dentist near Kadugodi, SmileNest Dental Clinic is a short drive away at Nallurhalli Circle, on Borewell Road beside Union Bank, and is open from 10 AM to 8 PM every day of the week.",
      "Patients who travel in by train or metro from other parts of Bengaluru can finish the journey with a short auto or cab ride from the station, so a dental appointment can be planned around the trip. Tell us when you book that you are coming from the station, and we can suggest a slot that fits your train or metro timing.",
      "Everyday dental problems — a sensitive tooth, a broken filling, or a wisdom tooth that keeps flaring up — are easier to manage when they are checked early. Our team handles routine care, extractions and root canals, as well as dentures for older family members, and we explain your options clearly, including the likely number of visits, before any treatment begins.",
    ],
    distance: "About 5–7 km — roughly 15–25 minutes by car outside peak hours",
    directions: [
      "From Kadugodi, head towards Hope Farm Junction on Whitefield Main Road.",
      "Continue along Whitefield Main Road towards Nallurhalli.",
      "At Nallurhalli Circle, take Borewell Road and look for Swathi Sapphire Commercial Complex beside Union Bank — the clinic is on the 2nd floor.",
      "From the metro or railway station, an auto or cab is the simplest option; share our Google Maps link with the driver.",
    ],
    landmarks: ["Whitefield (Kadugodi) metro station", "Whitefield railway station", "Kadugodi Tree Park", "Hope Farm Junction"],
    roads: ["Whitefield Main Road", "Borewell Road"],
    servicesNote:
      "People from Kadugodi usually come to us for general check-ups, root canals, extractions and dentures. Since several of these involve more than one appointment, the station connections nearby make follow-up visits easier for patients who don't drive.",
    services: ["general-dentistry", "root-canal-treatment", "oral-surgery", "dentures", "pediatric-dentistry"],
    faqs: [
      {
        q: "How do I reach SmileNest from Kadugodi?",
        a: "Head towards Hope Farm Junction and continue along Whitefield Main Road to Nallurhalli Circle, then take Borewell Road. It is about 5–7 km, roughly 15–25 minutes by car outside peak hours.",
      },
      {
        q: "Can I come by metro or train?",
        a: "Yes. The Whitefield (Kadugodi) metro station and Whitefield railway station are both in Kadugodi. From either, an auto or cab to Nallurhalli Circle is the simplest way to finish the trip.",
      },
      {
        q: "What should I tell the auto or cab driver?",
        a: "Ask for Swathi Sapphire Commercial Complex on Borewell Road, beside Union Bank, at Nallurhalli Circle, Whitefield. Sharing our Google Maps location also helps.",
      },
      {
        q: "Are you open on weekends?",
        a: "Yes. We are open Monday to Sunday, 10 AM to 8 PM.",
      },
      {
        q: "What if I have a toothache and need to be seen soon?",
        a: "Call +91 90364 27576 and describe the problem. For severe pain, swelling or a broken tooth, we will try to prioritise you.",
      },
    ],
  },

  // SEO-DRAFT: review with clinic
  {
    slug: "hope-farm",
    name: "Hope Farm",
    title: "Dentist near Hope Farm, Whitefield, Bengaluru",
    metaDescription:
      "Dentist near Hope Farm Junction for gum treatment, laser dentistry, whitening and smile makeovers. SmileNest, Nallurhalli Circle. Open daily, 10 AM–8 PM.",
    sub: "A short drive from Hope Farm Junction to a specialist-led clinic at Nallurhalli Circle, open every day.",
    intro: [
      "Hope Farm Junction is a busy crossing point for people moving between Kadugodi, Channasandra and the rest of Whitefield. If you live or work around it and want a dentist near Hope Farm without heading towards the city, SmileNest Dental Clinic is a short drive along Whitefield Main Road, at Nallurhalli Circle on Borewell Road, beside Union Bank. It is close enough for a quick weekday visit.",
      "Bleeding gums, bad breath or teeth that feel slightly loose are signs worth taking seriously. Dr. Urvashi Singh, our periodontist and laser specialist, assesses gum health in detail and explains options such as deep cleaning or laser-assisted gum treatment where they are appropriate. Treating gum disease early helps protect the bone that holds your teeth in place, and regular reviews keep any changes in check.",
      "Patients from Hope Farm also come to us for cosmetic work — whitening, reshaping chipped edges or a planned smile makeover. We discuss what is realistic for your teeth before starting and show you each step involved, so you know what to expect. Appointments are available every day from 10 AM to 8 PM, including weekends, so cosmetic visits can be planned around your week.",
    ],
    distance: "About 3–5 km — roughly 10–20 minutes by car outside peak hours",
    directions: [
      "From Hope Farm Junction, take Whitefield Main Road towards Nallurhalli.",
      "Continue to Nallurhalli Circle and turn onto Borewell Road.",
      "Look for Swathi Sapphire Commercial Complex beside Union Bank; SmileNest is on the 2nd floor.",
      "Coming by metro? Hopefarm Channasandra station is near the junction — an auto or cab is the simplest way to finish the trip.",
    ],
    landmarks: ["Hope Farm Junction", "Hopefarm Channasandra metro station (Purple Line)", "Channasandra"],
    roads: ["Whitefield Main Road", "Borewell Road"],
    servicesNote:
      "Gum care and cosmetic dentistry are what Hope Farm patients ask us about most. With a periodontist and laser specialist on the team, gum problems can be assessed and treated before any whitening or smile makeover is planned.",
    services: ["periodontics", "laser-dentistry", "teeth-whitening", "cosmetic-dentistry", "general-dentistry"],
    faqs: [
      {
        q: "How far is SmileNest from Hope Farm Junction?",
        a: "About 3–5 km along Whitefield Main Road to Nallurhalli Circle — roughly 10–20 minutes by car outside peak hours.",
      },
      {
        q: "Which metro station is closest to Hope Farm?",
        a: "Hopefarm Channasandra station on the Purple Line is near the junction. From there, an auto or cab to Nallurhalli Circle is usually the easiest way to reach the clinic.",
      },
      {
        q: "Do you treat bleeding or receding gums?",
        a: "Yes. Dr. Urvashi Singh, our periodontist, assesses gum problems and explains the treatment options, which may include deep cleaning or laser-assisted procedures depending on your case.",
      },
      {
        q: "Can I book a weekend appointment?",
        a: "Yes. The clinic is open Saturday and Sunday as well as weekdays, from 10 AM to 8 PM.",
      },
      {
        q: "How do I book?",
        a: "Call or WhatsApp +91 90364 27576, or send your details through the contact page, and we will confirm a time with you.",
      },
    ],
  },
];

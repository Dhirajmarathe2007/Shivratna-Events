/* ==========================================================================
   SHIVRATNA EVENTS — data.js
   Single source of truth for site content consumed by main.js
   (populateFromData). Update values here — HTML already carries the
   same content as a static fallback, so nothing breaks if this file
   fails to load.
   ========================================================================== */

var SE = {

  /* ── Credibility stats strip ── */
  stats: {
    eventsHosted:     "1,200+",
    yearsExperience:  "15+",
    guestCapacity:    "2,000+",
    googleRating:     "4.8\u2605"
  },

  /* ── Hero stat card ── */
  hero: {
    statValue: "1,200+",
    statDesc:  "Celebrations hosted across both venues since 2009."
  },

  /* ── Testimonials ──
     `hero: true` marks the single quote used in the hero testimonial
     card. The remaining entries (in array order) fill the three
     testimonial blocks on the homepage testimonials section. */
  testimonials: [
    {
      hero: true,
      quote: "They managed over 900 guests without a single delay. We didn't have to worry about anything on the day.",
      name: "Patil Family",
      event: "Wedding Ceremony",
      venue: "lawns"
    },
    {
      quote: "The venue looked exactly like the photos — if anything better. Our guests were genuinely impressed.",
      name: "Deshmukh Family",
      event: "Ring Ceremony",
      venue: "shiv-sagar"
    },
    {
      quote: "They managed over 900 guests without a single delay. We didn't have to worry about anything on the day.",
      name: "Patil Family",
      event: "Wedding Ceremony",
      venue: "lawns"
    },
    {
      quote: "Everything from the stage to the catering was handled in-house. It felt premium without being stressful.",
      name: "Shinde Family",
      event: "Reception Event",
      venue: "shiv-sagar"
    }
  ],

  /* ── Venue meta (capacity / parking) ── */
  venues: {
    lawns: {
      capacity: "2,000+ guests",
      parking:  "400+ vehicles",
      address:  "Near Dhule Bus Stand, Dhule"
    },
    shivSagar: {
      capacity: "800+ guests",
      parking:  "200+ vehicles",
      address:  "Station Road, Dhule"
    }
  },

  /* ── Contact ── */
  contact: {
    phoneDisplay: "+91 00000 00000",
    phoneHref:    "+910000000000",
    whatsappHref: "910000000000"
  },

  /* ── Gallery items (superset — gallery.html's 12 items; the
     homepage preview uses only the first 9). Both pages already
     carry these as static data-venue / data-category / data-label
     attributes in the HTML, so this array is only used by main.js
     as a fallback for any placeholder missing an attribute — it
     will never overwrite content that's already in the markup. ── */
  galleryItems: [
    { label: "Shivratna Lawns — Full Capacity",     venue: "lawns",      category: "Weddings" },
    { label: "Shivratna Lawns — Decorated Stage",   venue: "lawns",      category: "Weddings" },
    { label: "Shivratna Lawns — Evening Setup",     venue: "lawns",      category: "Weddings" },
    { label: "Shiv Sagar — Hall Interior",          venue: "shiv-sagar", category: "Receptions" },
    { label: "Shiv Sagar — Reception Stage",        venue: "shiv-sagar", category: "Receptions" },
    { label: "Shiv Sagar — Seating Arrangement",    venue: "shiv-sagar", category: "Receptions" },
    { label: "Shivratna Lawns — Entrance Decor",    venue: "lawns",      category: "Weddings" },
    { label: "Shiv Sagar — Lighting Detail",        venue: "shiv-sagar", category: "Receptions" },
    { label: "Shivratna Lawns — Mandap Setup",      venue: "lawns",      category: "Weddings" },
    { label: "Shiv Sagar — Guest Seating",          venue: "shiv-sagar", category: "Receptions" },
    { label: "Shivratna Lawns — Parking Area",      venue: "lawns",      category: "Weddings" },
    { label: "Shiv Sagar — Parking Area",           venue: "shiv-sagar", category: "Receptions" }
  ]
};

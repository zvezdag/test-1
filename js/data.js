/* =========================================================
   KËTU NDRYSHON GJITHÇKA — emrin, kontaktet, aplikacionet, videot.
   Nuk ke nevojë të prekësh HTML-në.
   ========================================================= */

window.PORTFOLIO = {
  brand: "Studio Krijuese",          // Emri yt ose i ekipit
  tagline: "Aplikacione & Video",
  email: "emaili-yt@example.com",    // Ndrysho me emailin tënd
  whatsapp: "355690000000",          // Numri pa "+" dhe pa hapësira
  location: "Shqipëri · Kosovë · Online",
  socials: {
    instagram: "https://instagram.com/",
    youtube: "https://youtube.com/",
    tiktok: "https://tiktok.com/",
    linkedin: "https://linkedin.com/"
  },

  stats: [
    { value: "20+", label: "Projekte të përfunduara" },
    { value: "1M+", label: "Shikime videosh" },
    { value: "100%", label: "Klientë të kënaqur" }
  ],

  /* ---------- APLIKACIONET ----------
     mockup: "fleet" | "shop" | "booking" (pamja e vizatuar automatikisht)
     image: opsionale, p.sh. "assets/img/flota.png" — zëvendëson mockup-in */
  apps: [
    {
      name: "Flota",
      type: "Financa e flotës · Web + Mobile",
      description:
        "Aplikacion për financat e flotës: çdo shofer e punëtor regjistron hyrjet dhe daljet ditore, ndërsa ti e sheh bilancin e secilit dhe të gjithë biznesit në një vend.",
      features: ["Hyrjet & daljet ditore për çdo shofer", "Bilanci i çdo punëtori", "Shpenzimet sipas makinës", "Përmbledhje ditore & mujore", "Pasqyrë e qartë e fitimit"],
      tech: ["React", "Node.js", "PostgreSQL"],
      mockup: "fleet",
      image: "",
      link: "#kontakt",
      featured: true
    },
    {
      name: "Dyqani Online",
      type: "E-commerce",
      description:
        "Dyqan online i shpejtë me pagesa, menaxhim porosish dhe stoku, i optimizuar për celular.",
      features: ["Pagesa online", "Paneli i porosive", "Njoftime SMS/Email"],
      tech: ["Next.js", "Stripe"],
      mockup: "shop",
      image: "",
      link: "#kontakt"
    },
    {
      name: "Rezervo",
      type: "Rezervime & Takime",
      description:
        "Aplikacion rezervimesh për sallone, klinika dhe restorante — klientët rezervojnë vetë 24/7.",
      features: ["Kalendar live", "Kujtesa automatike", "Statistika"],
      tech: ["Flutter", "Firebase"],
      mockup: "booking",
      image: "",
      link: "#kontakt"
    }
  ],

  /* ---------- VIDEOT ----------
     youtube: ID-ja e videos (p.sh. nga https://youtu.be/ABC123 → "ABC123")
     file:    ose skedar lokal, p.sh. "assets/videos/reklama.mp4"
     vertical: true për YouTube Shorts / Reels (video vertikale)
     thumb:   opsionale, foto e kopertinës
     category: duhet të jetë një nga videoCategories */
  videoCategories: ["Të gjitha", "Reklama", "Social Media", "Muzikë", "Dron", "Evente"],
  videos: [
    { title: "Hoteli", category: "Reklama", duration: "", youtube: "JJEAjPqK_sI", file: "", thumb: "", hue: 12 },
    { title: "Short #1", category: "Social Media", duration: "", youtube: "bNYlKufhvx4", vertical: true, file: "", thumb: "", hue: 300 },
    { title: "Short #2", category: "Social Media", duration: "", youtube: "JstaNBH9YPE", vertical: true, file: "", thumb: "", hue: 150 },
    { title: "Short #3", category: "Social Media", duration: "", youtube: "a3O7jY6jCjc", vertical: true, file: "", thumb: "", hue: 200 },
    { title: "Videoklip muzikor", category: "Muzikë", duration: "3:20", youtube: "", file: "", thumb: "", hue: 260 },
    { title: "Pamje nga ajri — bregdeti", category: "Dron", duration: "1:15", youtube: "", file: "", thumb: "", hue: 190 },
    { title: "Dasma — highlight", category: "Evente", duration: "4:00", youtube: "", file: "", thumb: "", hue: 340 }
  ],

  services: [
    { icon: "📱", title: "Aplikacione Web & Mobile", text: "Nga ideja te publikimi: sisteme menaxhimi, dyqane online, aplikacione për biznese." },
    { icon: "🎬", title: "Video Promovuese", text: "Reklama kreative që shesin — skenar, xhirim, montazh dhe ngjyrim." },
    { icon: "⚡", title: "Përmbajtje për Social Media", text: "Reels, TikTok dhe Shorts që ndalojnë scroll-in dhe rritin ndjekësit." },
    { icon: "🚁", title: "Xhirime me Dron", text: "Pamje kinematografike nga ajri për prona, evente dhe turizëm." },
    { icon: "🎨", title: "Dizajn UI/UX", text: "Ndërfaqe të bukura dhe të lehta për t'u përdorur, që klientët i duan." },
    { icon: "🚀", title: "Faqe Interneti", text: "Faqe të shpejta, moderne dhe të optimizuara për Google." }
  ]
};

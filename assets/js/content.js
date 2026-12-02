/* =====================================================================
   BOPEDI BAPEDI TECHNICAL HIGH SCHOOL: SITE CONTENT
   This is the ONE file to edit for school information, news, photos,
   documents and gallery. Anything marked  toConfirm / placeholder  is
   NOT verified and must be supplied or checked by the school.
   ===================================================================== */

window.SITE = {
  name: "Bopedi Bapedi Technical High School",
  short: "BB",
  motto: "Credo ut intelligam",
  mottoMeaning: "I believe that I may understand.",
  // Official emblem: put the file in /images and set the path, e.g. "images/emblem.png"
  emblem: "images/emblem.png",
  address: "Stand 84, Makgophong Section, Ga-Marishane, Sekhukhune, Limpopo, 1064",
  postal: "P.O. Box 61, Marishane, 1064",
  phone: "013 219 0004",
  phoneIntl: "+27132190004",
  cell: "082 394 9715",            // listed on the school's Facebook page: confirm
  cellIntl: "+27823949715",
  email: "bopedibapedi@gmail.com",
  emis: "924640064",
  municipality: "Makhuduthamaga Local Municipality",
  district: "Sekhukhune District, Limpopo",
  facebook: "https://www.facebook.com/people/Bopedi-Bapedi-Technical-High-School-BB/100083206876856/",
  whatsapp: "",                    // ONLY add once the school confirms a WhatsApp number, e.g. "27823949715"
  formEndpoint: "",                // optional: Formspree / Supabase function URL for the contact form
  mapsUrl: "https://maps.google.com/?q=-24.7271,29.7535",
  officeHours: ""                  // e.g. "Monday to Friday, 07:30 to 15:30"
};

/* Photographs. Leave "" to show a labelled placeholder.
   Use web-optimised JPG/WebP, ~1600px wide for heroes, ~900px for others. */
window.PHOTOS = {
  "prog-agri": "images/learner-smile.jpg",
  principal: "images/principal.jpg", "principal-portrait": "images/principal-portrait.jpg",
  "page-about": "images/school-gate.jpg", "page-academics": "images/technical-workshop.jpg", "page-departments": "images/classroom-2.jpg",
  "page-admissions": "images/uniform-blazers.jpg", "page-life": "images/drum-major.jpg", "page-news": "images/assembly.jpg",
  "page-contact": "images/school-gate.jpg", "page-gallery": "images/majorettes-field.jpg", "page-facilities": "images/classroom-1.jpg",
  "page-history": "images/school-banner.jpg", "page-vision": "images/learners-flags.jpg",
  hero: "images/learners-flags.jpg", welcome: "images/school-banner.jpg", cta: "images/majorettes-parade.jpg",
  about: "images/school-gate.jpg", admissions: "images/uniform-blazers.jpg",
  "prog-science": "images/technical-workshop.jpg", "prog-commerce": "images/classroom-2.jpg", "prog-humanities": "images/classroom-1.jpg",
  "fac-classrooms": "images/classroom-1.jpg", "fac-workshops": "images/technical-workshop.jpg", "fac-labs": "", "fac-computers": "", "fac-library": "", "fac-sport": "",
  "life-sport": "images/majorettes-grounds.jpg", "life-culture": "images/choir.jpg", "life-leadership": "images/learners-visitor.jpg",
  "life-events": "images/class-of-26.jpg", "life-competitions": "images/medal-winners.jpg", "life-community": "images/radio-interview.jpg"
};

/* Subjects as publicly listed for the school. The school must confirm
   the exact streams and combinations before publishing. */
window.PROGRAMMES = [
  { id: "engineering", photo: "prog-science", title: "Engineering & Technology",
    text: "Hands-on technical subjects that prepare learners for engineering studies, trades and industry.",
    subjects: ["Mechanical Engineering", "Electrical Engineering", "Civil Technology", "Engineering Graphics and Design"],
    careers: "Mechanical and electrical engineering, artisan trades, construction, manufacturing and technical drawing." },
  { id: "technical-sciences", photo: "prog-commerce", title: "Technical Mathematics & Sciences",
    text: "The mathematics and science foundation behind every technical career.",
    subjects: ["Technical Mathematics", "Technical Physics"],
    careers: "Engineering, applied sciences and further technical study at university or TVET college." },
  { id: "commerce", photo: "prog-humanities", title: "Commerce",
    text: "Financial skills for business, entrepreneurship and further study.",
    subjects: ["Accounting"],
    careers: "Accounting, auditing, finance, commerce and business management." },
  { id: "agri-consumer", photo: "prog-agri", title: "Agriculture & Consumer Studies",
    text: "Practical subjects connected to farming, food and everyday economics.",
    subjects: ["Agricultural Studies", "Consumer Studies"],
    careers: "Agriculture and agribusiness, food production, hospitality and small-business entrepreneurship." }
];
window.CORE_SUBJECTS = ["Sepedi Home Language", "English First Additional Language", "Life Orientation"];

window.DEPARTMENTS = [
  { name: "Engineering & Technology", subjects: "Mechanical Engineering, Electrical Engineering, Civil Technology, Engineering Graphics and Design" },
  { name: "Technical Sciences", subjects: "Technical Mathematics, Technical Physics" },
  { name: "Commerce", subjects: "Accounting" },
  { name: "Agriculture", subjects: "Agricultural Studies" },
  { name: "Consumer Sciences", subjects: "Consumer Studies" },
  { name: "Languages & Life Orientation", subjects: "Sepedi Home Language, English First Additional Language, Life Orientation" }
];

/* confirmed:false shows an "awaiting confirmation" label. Remove items the school does not have. */
window.FACILITIES = [
  { photo: "fac-workshops", title: "Technical workshops", text: "Hands-on electronics and soldering practicals.", confirmed: true },
  { photo: "fac-classrooms", title: "Classrooms", text: "Teaching spaces for Grades 8 to 12.", confirmed: true },
  { photo: "fac-labs", title: "Science laboratory", text: "Practical work for Physical and Life Sciences.", confirmed: false },
  { photo: "fac-computers", title: "Computer facilities", text: "Digital learning and computer skills.", confirmed: false },
  { photo: "fac-library", title: "Library", text: "Reading and study resources.", confirmed: false },
  { photo: "fac-sport", title: "Sports grounds", text: "Space for sport and physical education.", confirmed: false }
];

window.LIFE = [
  { photo: "life-sport", title: "Majorettes", text: "Our majorette squad in navy, white and gold." },
  { photo: "life-culture", title: "Parades & culture", text: "Flying the BB flag at community events." },
  { photo: "life-leadership", title: "Learner leadership", text: "The RCL and learner leaders." },
  { photo: "life-events", title: "Class of 2026", text: "Our matrics and their class jackets." },
  { photo: "life-competitions", title: "Competitions", text: "Learners who brought home medals." },
  { photo: "life-community", title: "In the community", text: "Learners speaking on community radio." }
];

/* Leave value null until the school supplies a VERIFIED figure. */
window.HIGHLIGHTS = [
  { label: "NSC pass rate", value: null, year: "" },
  { label: "Bachelor passes", value: null, year: "" },
  { label: "Subject distinctions", value: null, year: "" },
  { label: "Year founded", value: null, year: "" }
];

window.VALUES = []; // add the school OFFICIAL values here, e.g. ["Discipline", "Respect"]

/* Downloads: put PDFs in /documents and set file, e.g. "documents/application-form.pdf" */
window.DOCUMENTS = [
  { title: "Application form", note: "Grade 8 and Grade 10", file: "" },
  { title: "Admission policy", note: "School Governing Body policy", file: "" },
  { title: "School calendar", note: "Term dates", file: "" },
  { title: "Code of conduct", note: "For learners and parents", file: "" }
];

/* NEWS: add OFFICIAL school news here. It sorts by date automatically.
   Example:
   { id: "admissions-2027", date: "2027-01-15", category: "Announcements",
     title: "Admissions for 2027", intro: "One-sentence summary.",
     body: ["Paragraph one.", "Paragraph two."], photo: "images/uniform-blazers.jpg" }
   While this list is empty, the site shows a tidy "follow us on Facebook" panel instead. */
window.NEWS = [
  { id: "70th-anniversary", date: "2026-10-10", category: "Heritage",
    title: "Bopedi Bapedi celebrates 70 years",
    intro: "Alumni, former educators and principals, traditional leaders and community members gathered in Ga-Marishane to mark the school’s 70th anniversary.",
    body: ["On 10 October 2026, Bopedi Bapedi marked seven decades of education in Ga-Marishane. The celebration brought together former learners, current and former educators, former principals, members of the School Governing Body, traditional leadership, community leaders and government representatives.",
           "The anniversary was reported by the Middelburg Observer. Former learners who would like to share photographs or memories for the school’s history are invited to contact the school office."],
    photo: "images/school-banner.jpg" },
  { id: "anti-drug-campaign-2024", date: "2024-02-28", category: "Community",
    title: "About 1,000 learners attend anti-drug campaign at Bopedi Bapedi",
    intro: "The Marishane Youth Hub hosted an anti-drug-abuse campaign for high schools in the community at the Marishane Sports Complex.",
    body: ["On 28 February 2024, the Marishane Youth Hub held an anti-drug-abuse campaign for all the high schools in the community. Approximately 1,000 learners attended the event at the Marishane Sports Complex, under Bopedi Bapedi Technical High School.",
           "Speakers, including representatives of the Moroangoato Traditional Council, encouraged learners to stay in school, avoid drugs and support friends affected by substance abuse. The event was reported by IUE Magazine."],
    photo: "images/school-gate.jpg" }
];

/* Gallery. cat: academic | sport | culture | events. Add src when you have photos. */
window.GALLERY = [
  { cat: "culture",      caption: "Leading the parade",              src: "images/drum-major.jpg",         alt: "A learner in a navy blazer and hat leading the school majorettes on parade" },
  { cat: "culture",      caption: "School choir",                    src: "images/choir.jpg",              alt: "Learners in navy blazers with gold trim singing in the school choir" },
  { cat: "culture",      caption: "Majorettes at school",            src: "images/majorettes-grounds.jpg", alt: "Majorettes in navy and white performing on the school grounds in front of a brick building" },
  { cat: "events",       caption: "School gathering",                src: "images/assembly.jpg",           alt: "Learners seated in a large marquee tent at a school event" },
  { cat: "events",       caption: "Learners with the school flags",  src: "images/learners-flags.jpg",     alt: "A large group of Bopedi Bapedi learners in uniform standing on red soil, holding white school flags" },
  { cat: "culture",      caption: "Majorettes on parade",            src: "images/majorettes-parade.jpg",  alt: "Majorettes in white and navy uniforms with gold trim marching down a road carrying school flags" },
  { cat: "technical",    caption: "Electronics practical",           src: "images/technical-workshop.jpg", alt: "Learners soldering circuit components at a workshop bench" },
  { cat: "achievements", caption: "Medal winners",                   src: "images/medal-winners.jpg",      alt: "Learners wearing medals posing in front of a school building" },
  { cat: "culture",      caption: "Majorette squad",                 src: "images/majorettes-field.jpg",   alt: "Majorette squad in navy and white with pom-poms marching across a grass field" },
  { cat: "events",       caption: "School pride in the hall",        src: "images/school-banner.jpg",      alt: "Learners in a hall holding up a large banner with the Bopedi Bapedi emblem" },
  { cat: "technical",    caption: "In the classroom",                src: "images/classroom-1.jpg",        alt: "Learners working at desks in a bright yellow classroom" },
  { cat: "community",    caption: "On community radio",              src: "images/radio-interview.jpg",    alt: "A learner in school uniform being interviewed at a community radio outside broadcast" },
  { cat: "events",       caption: "Class of 2026",                   src: "images/class-of-26.jpg",        alt: "Two matric learners seen from behind wearing white Class of 26 jackets" },
  { cat: "events",       caption: "A visit to the school",           src: "images/learners-visitor.jpg",   alt: "Learners in navy and gold tracksuits posing with a visitor in the school hall" },
  { cat: "technical",    caption: "Lesson in progress",              src: "images/classroom-2.jpg",        alt: "Learners reading handouts during a lesson in a classroom" },
  { cat: "events",       caption: "Welcome to BB",                   src: "images/school-gate.jpg",        alt: "The school entrance with Bopedi Bapedi welcome boards showing the emblem" },
  { cat: "culture",      caption: "School uniform",                  src: "images/uniform-blazers.jpg",    alt: "Seven learners in navy blazers with the gold school badge" },
  { cat: "culture",      caption: "Smiles at school",                src: "images/learner-smile.jpg",      alt: "A smiling learner in a navy and gold school beanie and jersey" }
];
window.GALLERY_CATS = { culture: "Culture & majorettes", technical: "Technical learning", events: "School events", achievements: "Achievements", community: "Community" };

/* Descriptive alt text for photos used across the site */
window.ALT = {
  "images/drum-major.jpg": "A learner leading the school majorettes on parade",
  "images/choir.jpg": "The school choir in navy blazers",
  "images/majorettes-grounds.jpg": "Majorettes performing on the school grounds",
  "images/assembly.jpg": "Learners gathered in a marquee at a school event",
  "images/principal.jpg": "Principal M.G. Kgetjepe addressing a meeting at the school",
  "images/principal-portrait.jpg": "Portrait of Principal M.G. Kgetjepe",
  "images/learners-flags.jpg": "Bopedi Bapedi learners gathered outdoors with the school flags",
  "images/school-banner.jpg": "Learners holding up the Bopedi Bapedi banner in the school hall",
  "images/school-gate.jpg": "The Bopedi Bapedi school entrance and welcome boards",
  "images/technical-workshop.jpg": "Learners soldering circuits during a technical practical",
  "images/classroom-1.jpg": "Learners at work in a classroom",
  "images/classroom-2.jpg": "Learners reading during a lesson",
  "images/uniform-blazers.jpg": "Learners in navy school blazers with the gold badge",
  "images/majorettes-parade.jpg": "School majorettes marching with flags",
  "images/majorettes-field.jpg": "School majorette squad on a field",
  "images/learners-visitor.jpg": "Learners with a visitor in the school hall",
  "images/class-of-26.jpg": "Matric learners in Class of 26 jackets",
  "images/medal-winners.jpg": "Learners wearing medals",
  "images/radio-interview.jpg": "A learner interviewed on community radio",
  "images/learner-smile.jpg": "A smiling learner in school uniform"
};


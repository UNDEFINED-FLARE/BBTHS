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
  emblem: "images/emblem.jpg",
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
  hero: "", welcome: "", cta: "", about: "", admissions: "",
  "prog-science": "", "prog-commerce": "", "prog-humanities": "",
  "fac-classrooms": "", "fac-workshops": "", "fac-labs": "", "fac-computers": "", "fac-library": "", "fac-sport": "",
  "life-sport": "", "life-culture": "", "life-leadership": "", "life-events": "", "life-competitions": "", "life-community": ""
};

/* Subjects as publicly listed for the school. The school must confirm
   the exact streams and combinations before publishing. */
window.PROGRAMMES = [
  { id: "science", photo: "prog-science", title: "Science, Mathematics & Technology",
    text: "For learners heading towards engineering, the sciences and technical careers.",
    subjects: ["Mathematics", "Physical Sciences", "Technology", "Life Sciences"] },
  { id: "commerce", photo: "prog-commerce", title: "Commerce",
    text: "For learners interested in business, finance and entrepreneurship.",
    subjects: ["Accounting", "Economics", "Management Sciences"] },
  { id: "humanities", photo: "prog-humanities", title: "Humanities & Tourism",
    text: "For learners drawn to people, places, history and the tourism industry.",
    subjects: ["History", "Geography", "Tourism", "Social Sciences"] }
];
window.CORE_SUBJECTS = ["English", "Mathematical Literacy", "Life Orientation"];

window.DEPARTMENTS = [
  { name: "Mathematics & Physical Sciences", subjects: "Mathematics, Mathematical Literacy, Physical Sciences" },
  { name: "Technology", subjects: "Technology" },
  { name: "Life Sciences", subjects: "Life Sciences" },
  { name: "Commerce", subjects: "Accounting, Economics, Management Sciences" },
  { name: "Humanities", subjects: "History, Geography, Tourism, Social Sciences" },
  { name: "Languages & Life Orientation", subjects: "English, Life Orientation" }
];

/* confirmed:false shows an "awaiting confirmation" label. Remove items the school does not have. */
window.FACILITIES = [
  { photo: "fac-classrooms", title: "Classrooms", text: "Teaching spaces for Grades 8 to 12.", confirmed: false },
  { photo: "fac-workshops", title: "Technical workshops", text: "Practical spaces for Technology learners.", confirmed: false },
  { photo: "fac-labs", title: "Science laboratory", text: "Practical work for Physical and Life Sciences.", confirmed: false },
  { photo: "fac-computers", title: "Computer facilities", text: "Digital learning and computer skills.", confirmed: false },
  { photo: "fac-library", title: "Library", text: "Reading and study resources.", confirmed: false },
  { photo: "fac-sport", title: "Sports grounds", text: "Space for sport and physical education.", confirmed: false }
];

window.LIFE = [
  { photo: "life-sport", title: "Sport", text: "Teams, training and inter-school fixtures." },
  { photo: "life-culture", title: "Culture & heritage", text: "Music, dance and Sepedi heritage." },
  { photo: "life-leadership", title: "Learner leadership", text: "The RCL and learner leaders." },
  { photo: "life-events", title: "School events", text: "Prize-giving, open days and celebrations." },
  { photo: "life-competitions", title: "Competitions", text: "Olympiads, expos and contests." },
  { photo: "life-community", title: "Community", text: "Work with parents and Ga-Marishane." }
];

/* Leave value null until the school supplies a VERIFIED figure. */
window.HIGHLIGHTS = [
  { label: "NSC pass rate", value: null, year: "" },
  { label: "Bachelor passes", value: null, year: "" },
  { label: "Subject distinctions", value: null, year: "" },
  { label: "Year founded", value: null, year: "" }
];

window.VALUES = ["Discipline", "Respect", "Excellence", "Integrity", "Community"]; // placeholder: confirm

/* Downloads: put PDFs in /documents and set file, e.g. "documents/application-form.pdf" */
window.DOCUMENTS = [
  { title: "Application form", note: "Grade 8 and Grade 10", file: "" },
  { title: "Admission policy", note: "School Governing Body policy", file: "" },
  { title: "School calendar", note: "Term dates", file: "" },
  { title: "Code of conduct", note: "For learners and parents", file: "" }
];

/* NEWS. All items below are SAMPLE PLACEHOLDERS (sample:true). Replace them.
   Fields: id (url-safe), date (YYYY-MM-DD), category, title, intro, body [paragraphs], photo (path or "") */
window.NEWS = [
  { id: "admissions-2027", sample: true, date: "", category: "Announcements",
    title: "Admissions for the 2027 school year",
    intro: "Information for parents of learners applying for Grade 8 and Grade 10.",
    body: ["This is a sample article that shows how news appears on the website. Replace it with the school's official admissions announcement, including dates and the documents required.",
           "Parents can contact the school office for enquiries."], photo: "" },
  { id: "examination-timetable", sample: true, date: "", category: "Examinations",
    title: "Examination timetable published",
    intro: "Learners should check the timetable and prepare for the examination period.",
    body: ["Sample article. Replace with the school's examination notice and attach the timetable under Downloads."], photo: "" },
  { id: "parents-meeting", sample: true, date: "", category: "Events",
    title: "Parents' meeting",
    intro: "All parents and guardians are invited to the school meeting.",
    body: ["Sample article. Replace with the date, time, venue and agenda for the meeting."], photo: "" },
  { id: "sport-results", sample: true, date: "", category: "Sport",
    title: "Results from the circuit sports day",
    intro: "A summary of how our teams performed.",
    body: ["Sample article. Replace with verified results and photographs, with permission from parents."], photo: "" },
  { id: "academic-support", sample: true, date: "", category: "Academic",
    title: "Extra classes for Grade 12 learners",
    intro: "Details of academic support for matric learners.",
    body: ["Sample article. Replace with the school's academic support programme."], photo: "" }
];

/* Gallery. cat: academic | sport | culture | events. Add src when you have photos. */
window.GALLERY = [
  { cat: "academic", caption: "Classroom", src: "" },
  { cat: "academic", caption: "Science practical", src: "" },
  { cat: "sport", caption: "Soccer", src: "" },
  { cat: "sport", caption: "Netball", src: "" },
  { cat: "culture", caption: "Heritage Day", src: "" },
  { cat: "culture", caption: "Choir", src: "" },
  { cat: "events", caption: "Prize-giving", src: "" },
  { cat: "events", caption: "Matric farewell", src: "" },
  { cat: "academic", caption: "Technology class", src: "" }
];

/* =========================================================
   EVENTS DATA: the only file you need to edit for events.

   • To add a POST to an event: add an object to that event's
     `posts` list (newest first is not required; posts are sorted
     by date automatically).
   • To add a NEW EVENT: copy one event block below, give it a
     new `id`, then copy any folder in /events/ (e.g. events/
     hackathon-2027/) to events/<new-id>/ and change the two
     lines marked EDIT in its index.html.
   • Dates use Indian time. Write them as "2026-12-25" or
     "2026-12-25T10:00:00+05:30". Leave `start` empty ("") if
     the date is not fixed yet; the page will show "Date TBA".
   • Image paths are relative to the site root.
   ========================================================= */
window.EVENTS = [
  /* ------------------------------------------------------- */
  {
    id: "open-day-2026",
    title: "Open Day 2026",
    kind: "Open Day",
    featured: true,                       // shown as the banner on the home page
    countdown: true,
    start: "2027-01-09T10:00:00+05:30",
    end: "2027-01-09T13:00:00+05:30",
    dateLabel: "Saturday, 9 January 2027",
    timeLabel: "10:00 AM onwards",
    venue: "Coforge Data & AI Lab, First Floor, TLC Building, IIT (BHU) Varanasi",
    venueShort: "Coforge Data & AI Lab, IIT (BHU)",
    audience: "Open to everyone",
    fee: "Free entry",
    summary: "Visit the lab to explore AI, experience innovation and connect with research at the Coforge Data & AI Lab. New this year: a Research Abstract Competition with poster presentations.",
    tribute: "In memory of Mahamana Pandit Madan Mohan Malaviya, Founder of BHU.",
    poster: "assets/img/events/open-day-2026-poster.jpg",
    cover: "assets/img/lab_hero.jpg",
    register: {
      url: "https://docs.google.com/forms/d/e/1FAIpQLSe1VT3SKCvS0FY0TP609CyaeYnCw9XdT6udKKgQtEdq7e5PFg/viewform",
      qr: "assets/img/events/register_qr.png",
      label: "Register now",
      note: "Registration is free. The same form is used for Research Abstract Competition entries."
    },
    about: [
      "Open Day opens the doors of the Coforge Data & AI Lab to students, families and anyone curious about artificial intelligence. Walk through the lab, see live research demos, and talk to the people building them.",
      "The day brings together an industry expert talk, short research talks by PhD scholars, a guided look at lab projects and an open discussion on project, paper and patent ideas."
    ],
    highlights: [
      { icon: "bulb",  title: "Discover", text: "The latest AI projects from the lab." },
      { icon: "code",  title: "Try",      text: "Hands-on tech demos you can play with." },
      { icon: "users", title: "Meet",     text: "Researchers and mentors from IIT (BHU) and Coforge." },
      { icon: "globe", title: "Learn",    text: "How AI shows up in everyday life." }
    ],
    programmeTitle: "Programme (tentative)",
    programme: [
      ["10 min", "Welcome and lab introduction"],
      ["45 min", "Industry expert talk, with Q&A"],
      ["30 min", "Five PhD research talks (5 + 1 minutes each)"],
      ["30 min", "Group photograph, interaction and lab project walk-through"],
      ["30 min", "Project, paper and patent idea discussion"],
      ["5 min",  "Closing and vote of thanks"]
    ],
    programmeTotal: "About 2.5 hours",
    programmeNote: "Poster presentations by the shortlisted Research Abstract Competition teams also take place on the day. Exact slots will be posted here.",
    competition: {
      title: "Research Abstract Competition",
      subtitle: "Poster presentation for selected abstracts",
      text: "Submit a short research abstract. Ten entries will be invited to present a poster in person at Open Day, and the best three teams win a paid summer research internship.",
      timeline: [
        { date: "2026-12-01", title: "Registration opens", text: "Topics announced" },
        { date: "2026-12-30", title: "Abstract deadline",  text: "Submit your abstract" },
        { date: "2027-01-02", title: "Results announced",  text: "10 invited to present" },
        { date: "2027-01-05", title: "Poster deadline",    text: "Submit your poster" },
        { date: "2027-01-09", title: "Poster presentation", text: "In person at Open Day" }
      ],
      prize: { headline: "Top 3 teams win a paid summer research internship", text: "Plus exciting prizes for participants." }
    },
    faq: [
      { q: "Is there an entry fee?", a: "No. Entry to Open Day is free." },
      { q: "Who can attend?", a: "Everyone is welcome: school and college students, researchers, teachers, parents and anyone interested in AI." },
      { q: "Do I need to register?", a: "Yes, please register using the form so we can plan the visit. You can also scan the QR code on the poster." },
      { q: "Who can enter the Research Abstract Competition, and on what topics?", a: "Eligibility, team size and the list of topics are given on the registration form." },
      { q: "What happens after I submit an abstract?", a: "Results are announced on 2 January. Ten entries are invited to send a poster by 5 January and present it in person on 9 January." },
      { q: "Where exactly is the lab?", a: "First Floor, TLC Building, IIT (BHU) Varanasi. See the Contact page for a map." },
      { q: "Whom do I contact with questions?", a: "Email manager.ailab@itbhu.ac.in." }
    ],
    downloads: [
      { label: "Download poster (PNG)", href: "assets/img/events/open-day-2026-poster.png" }
    ],
    gallery: [
      
    ],
    posts: [
      {
        id: "registration-open",
        date: "2026-12-01",
        tag: "Announcement",
        title: "Registration is open for Open Day 2026",
        body: "<p>Registration for Open Day 2026 and the new <b>Research Abstract Competition</b> is now open, and the competition topics are listed on the form.</p><p>Abstracts are due on <b>30 December</b>. Ten entries will be invited to present a poster at Open Day on 9 January, and the top three teams win a paid summer research internship.</p>",
        link: { label: "Register", href: "https://docs.google.com/forms/d/e/1FAIpQLSe1VT3SKCvS0FY0TP609CyaeYnCw9XdT6udKKgQtEdq7e5PFg/viewform" }
      },
      {
        id: "poster-released",
        date: "2026-12-01",
        tag: "Media",
        title: "The Open Day 2026 poster is out",
        body: "<p>Share it with your friends, classmates and teachers. The poster was designed by Kishan Sharma, a student at IIT (BHU).</p>",
        image: "assets/img/events/open-day-2026-poster.jpg"
      }
    ]
  },

  /* ------------------------------------------------------- */
  {
    id: "school-open-day-2026",
    title: "AI Lab Open Day for School Students",
    kind: "Outreach",
    start: "2026-12-14T10:00:00+05:30",
    end: "2026-12-14T13:00:00+05:30",
    dateLabel: "Tuesday, 14 December 2026",
    timeLabel: "10:00 AM onwards",
    venue: "Coforge Data & AI Lab, IIT (BHU) Varanasi",
    venueShort: "IIT (BHU) Varanasi",
    audience: "School students and teachers",
    fee: "Free",
    summary: "A day for school students to meet AI researchers, try hands-on AI activities and see how AI is used in health, environment and agriculture.",
    poster: "assets/img/events/school-open-day-poster.jpg",
    cover: "assets/img/events/school-open-day-poster.jpg",
    register: null,                             // add { url, label, qr } when the form is ready
    about: [
      "Explore the world of AI at the Coforge Data & AI Lab of IIT (BHU), Varanasi. This open day is designed for school students, with content that is hands-on, easy to follow and focused on real applications.",
      "Students will visit the lab in small batches, hear a short talk on careers in AI, and take part in an activity built around real problems."
    ],
    highlights: [
      { icon: "users", title: "Meet AI researchers", text: "Talk to PhD scholars and faculty working on AI." },
      { icon: "code",  title: "Try hands-on AI activities", text: "Interactive activities designed for school students." },
      { icon: "leaf",  title: "Explore real-world AI", text: "Applications in health, environment and agriculture." },
      { icon: "gift",  title: "Activities and souvenirs", text: "Quizzes, prizes and souvenirs to take home." }
    ],
    steps: {
      title: "For schools",
      items: [
        { title: "Watch this page", text: "The date and the registration process will be posted here first." },
        { title: "Nominate students", text: "Schools will be notified with enough notice to nominate students and accompanying teachers." },
        { title: "Visit the lab", text: "Students visit in batches, with talks held in a larger hall." }
      ]
    },
    faq: [
      { q: "When was it held?", a: "Tuesday, 14 December 2026, from 10:00 AM onwards." },
      { q: "How can my school take part in future sessions?", a: "Teachers can write to manager.ailab@itbhu.ac.in to be added to the notification list." }
    ],
    downloads: [
      { label: "Download poster", href: "assets/img/events/school-open-day-poster.jpg" }
    ],
    gallery: [
      { src: "events/school-open-day-2026/group.jpeg", caption: "Group photo",
        photos: [
          "events/school-open-day-2026/group/group-01.jpg",
          "events/school-open-day-2026/group/group-02.jpg",
          "events/school-open-day-2026/group/group-03.jpg"
        ] },
      { src: "events/school-open-day-2026/prize/prize-25.jpg", caption: "Prize distribution",
        photos: [                                // more photos: the card becomes an album
          "events/school-open-day-2026/prize.jpeg",
          "events/school-open-day-2026/prize/prize-01.jpg",
          "events/school-open-day-2026/prize/prize-02.jpg",
          "events/school-open-day-2026/prize/prize-03.jpg",
          "events/school-open-day-2026/prize/prize-04.jpg",
          "events/school-open-day-2026/prize/prize-05.jpg",
          "events/school-open-day-2026/prize/prize-06.jpg",
          "events/school-open-day-2026/prize/prize-07.jpg",
          "events/school-open-day-2026/prize/prize-08.jpg",
          "events/school-open-day-2026/prize/prize-09.jpg",
          "events/school-open-day-2026/prize/prize-10.jpg",
          "events/school-open-day-2026/prize/prize-11.jpg",
          "events/school-open-day-2026/prize/prize-12.jpg",
          "events/school-open-day-2026/prize/prize-13.jpg",
          "events/school-open-day-2026/prize/prize-14.jpg",
          "events/school-open-day-2026/prize/prize-15.jpg",
          "events/school-open-day-2026/prize/prize-16.jpg",
          "events/school-open-day-2026/prize/prize-17.jpg",
          "events/school-open-day-2026/prize/prize-18.jpg",
          "events/school-open-day-2026/prize/prize-19.jpg",
          "events/school-open-day-2026/prize/prize-20.jpg",
          "events/school-open-day-2026/prize/prize-21.jpg",
          "events/school-open-day-2026/prize/prize-22.jpg",
          "events/school-open-day-2026/prize/prize-23.jpg",
          "events/school-open-day-2026/prize/prize-24.jpg"
        ] },
      { src: "events/school-open-day-2026/labteam/lab-01.jpg", caption: "With the lab team",
        photos: [
          "events/school-open-day-2026/labteam/lab-02.jpg",
          "events/school-open-day-2026/labteam/lab-03.jpg",
          "events/school-open-day-2026/labteam/lab-04.jpg",
          "events/school-open-day-2026/labteam/lab-05.jpg",
          "events/school-open-day-2026/labteam/lab-06.jpg",
          "events/school-open-day-2026/labteam/lab-07.jpg",
          "events/school-open-day-2026/labteam/lab-08.jpg",
          "events/school-open-day-2026/labteam/lab-09.jpg",
          "events/school-open-day-2026/labteam/lab-10.jpg",
          "events/school-open-day-2026/labteam/lab-11.jpg",
          "events/school-open-day-2026/labteam/lab-12.jpg",
          "events/school-open-day-2026/labteam/lab-13.jpg",
          "events/school-open-day-2026/labteam/lab-14.jpg",
          "events/school-open-day-2026/labteam/lab-15.jpg",
          "events/school-open-day-2026/labteam/lab-16.jpg",
          "events/school-open-day-2026/labteam/lab-17.jpg",
          "events/school-open-day-2026/labteam/lab-18.jpg",
          "events/school-open-day-2026/labteam/lab-19.jpg",
          "events/school-open-day-2026/labteam/lab-20.jpg",
          "events/school-open-day-2026/labteam/lab-21.jpg",
          "events/school-open-day-2026/labteam/lab-22.jpg"
        ] }
    ],
    posts: [
      {
        id: "announced",
        date: "2026-12-01",
        tag: "Announcement",
        title: "Open Day for school students: coming this December",
        body: "<p>We are planning a dedicated Open Day for school students in December 2026. The date and registration details will be shared on this page and with schools directly.</p>",
        image: "assets/img/events/school-open-day-poster.jpg"
      }
    ]
  },

  /* ------------------------------------------------------- */
  {
    id: "hackathon-2027",
    title: "Coforge Data & AI Lab Hackathon",
    kind: "Hackathon",
    start: "",                                  // finale date not fixed yet
    dateLabel: "Finale planned for early January 2027",
    timeLabel: "To be announced",
    venue: "Coforge Data & AI Lab, IIT (BHU) Varanasi",
    venueShort: "IIT (BHU) Varanasi",
    audience: "Undergraduate and PhD students",
    fee: "Open entry",
    summary: "An AI problem-solving competition. Problem statements are released in advance, teams build for two weeks, and the top five present at a live finale.",
    poster: "",
    cover: "assets/img/lab_hero.jpg",
    register: null,
    about: [
      "The hackathon invites teams to solve real AI problems set by the lab. Problem statements are released in advance so that teams have time to build working solutions.",
      "Faculty members and PhD scholars review every submission and shortlist five teams, who present their solutions to a panel of judges at the finale."
    ],
    highlights: [
      { icon: "doc",    title: "Problem statements", text: "Released in advance, focused on real-world AI problems." },
      { icon: "code",   title: "Two weeks to build", text: "Submit a short report, code and a demo video." },
      { icon: "users",  title: "Top five teams", text: "Shortlisted by faculty and PhD scholars." },
      { icon: "trophy", title: "Live finale", text: "Present to judges; prizes announced on the day." }
    ],
    steps: {
      title: "How it works",
      items: [
        { title: "Problem statements released", text: "Read the challenges and form your team." },
        { title: "Build for two weeks", text: "Develop your solution and submit a short report, code and a demonstration video." },
        { title: "Evaluation", text: "Faculty and PhD scholars evaluate the submissions and shortlist five teams." },
        { title: "Finale", text: "The five teams present live to the judges, followed by results and prizes." }
      ]
    },
    programmeTitle: "Finale programme (tentative)",
    programme: [
      ["10 min", "Welcome, challenge overview and judging criteria"],
      ["75 min", "Five team presentations (10 min talk + 5 min Q&A each)"],
      ["20 min", "Judges' deliberation and participant interaction"],
      ["10 min", "Results and prize distribution"],
      ["5 min",  "Closing and vote of thanks"]
    ],
    programmeTotal: "2 hours",
    faq: [
      { q: "Who can take part?", a: "Entry is open. The hackathon is aimed mainly at undergraduate and PhD students." },
      { q: "When will problem statements be released?", a: "They will be posted on this page along with the registration link." }
    ],
    posts: [
      {
        id: "coming-soon",
        date: "2026-12-01",
        tag: "Coming soon",
        title: "A hackathon is on the way",
        body: "<p>The lab is planning its first AI hackathon, with the finale planned for early January 2027. Problem statements, team rules and the registration link will be posted here.</p>"
      }
    ]
  }
];

/* Lab milestones shown on the Events page timeline.
   Add `date` (e.g. "2025-03") when you have it; leave "" to hide the date. */
window.MILESTONES = [
  { date: "", title: "MoU signed and project initiated", text: "Coforge and IIT (BHU) sign an MoU to set up the lab as a CSR initiative." },
  { date: "", title: "High-tech lab space established", text: "GPU workstations, cloud support and a collaborative workspace on the first floor of the TLC Building." },
  { date: "", title: "Funded research projects", text: "Four Coforge-funded research projects begin, led by IIT (BHU) faculty." },
  { date: "", title: "Certification courses launched", text: "AI for Programmers, Essential Math for Data Science and AI for Data Science." },
  { date: "2027-01-09", title: "Open Day 2026", text: "The lab's first Open Day, with a Research Abstract Competition.", link: "events/open-day-2026/index.html" },
  { date: "2027-01", title: "AI Hackathon finale (planned)", text: "Top five teams present their solutions.", link: "events/hackathon-2027/index.html", future: true }
];

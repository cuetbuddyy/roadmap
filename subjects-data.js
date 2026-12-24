window.CB_DATA = {
  brand: {
    name: "CUET Buddy",
    telegramUrl: "https://t.me/cuetbuddyofficial",
    telegramHandle: "@cuetbuddyofficial",
    whatsappUrl: "https://whatsapp.com/channel/0029VbDGmejKLaHtBT8uQx3f",
    founder: {
      name: "Jatin Verma",
      telegramHandle: "@jatinvermaz1",
      telegramUrl: "https://t.me/jatinvermaz1",
      whatsappDisplay: "+91 96255 97599",
      whatsappUrl:
        "https://wa.me/919625597599?text=Hi%20Jatin%2C%20I%20visited%20CUET%20Buddy%20and%20have%20a%20doubt."
    },
    patternNote:
      "Planning note: Based on the CUET UG 2026 pattern (50 compulsory MCQs, 60 min, +5 right / −1 wrong, 250 marks per subject). We will update roadmaps as soon as NTA drops the official CUET UG 2027 syllabus & bulletin."
  },

  subjectCategories: [
    "all",
    "live now",
    "Language",
    "General Test",
    "Commerce",
    "Humanities",
    "Science"
  ],

  subjects: [
    {
      id: "english",
      name: "English",
      fullName: "English Language (Section IA)",
      category: "Language",
      status: "live",
      color: "blue",
      tilt: "-1.6deg",
      emoji: "📖",
      timeline: "2–3 months",
      meta: "250 marks · free",
      foot: "RC · Vocab · Grammar"
    },
    {
      id: "gat",
      name: "General Test",
      fullName: "General Aptitude Test (GAT)",
      category: "General Test",
      status: "soon",
      color: "peach",
      tilt: "1.4deg",
      emoji: "🧠",
      timeline: "coming soon",
      meta: "vote on TG",
      foot: "Quant · LR · GK"
    },
    {
      id: "economics",
      name: "Economics",
      fullName: "Macro & Indian Economy",
      category: "Commerce",
      status: "soon",
      color: "yellow",
      tilt: "-1.1deg",
      emoji: "📈",
      timeline: "coming soon",
      meta: "vote on TG",
      foot: "NCERT + MCQs"
    },
    {
      id: "accountancy",
      name: "Accountancy",
      fullName: "Partnership, Companies & Analysis",
      category: "Commerce",
      status: "soon",
      color: "mint",
      tilt: "1.3deg",
      emoji: "🧾",
      timeline: "coming soon",
      meta: "vote on TG",
      foot: "Concepts + sums"
    },
    {
      id: "business-studies",
      name: "Business Studies",
      fullName: "Management & Marketing NCERT",
      category: "Commerce",
      status: "soon",
      color: "lavender",
      tilt: "-1.3deg",
      emoji: "💼",
      timeline: "coming soon",
      meta: "vote on TG",
      foot: "Case studies"
    },
    {
      id: "political-science",
      name: "Political Science",
      fullName: "Contemporary World & Indian Politics",
      category: "Humanities",
      status: "soon",
      color: "rose",
      tilt: "1.1deg",
      emoji: "🏛️",
      timeline: "coming soon",
      meta: "vote on TG",
      foot: "Timeline notes"
    },
    {
      id: "history",
      name: "History",
      fullName: "Themes in Indian History I–III",
      category: "Humanities",
      status: "soon",
      color: "peach",
      tilt: "-0.9deg",
      emoji: "📜",
      timeline: "coming soon",
      meta: "vote on TG",
      foot: "NCERT line drills"
    },
    {
      id: "mathematics",
      name: "Maths / Applied",
      fullName: "Core Maths & Applied Mathematics",
      category: "Science",
      status: "soon",
      color: "blue",
      tilt: "1.5deg",
      emoji: "📐",
      timeline: "coming soon",
      meta: "vote on TG",
      foot: "Formula sheets"
    },
    {
      id: "physics",
      name: "Physics",
      fullName: "Class 12 NCERT Physics Domain",
      category: "Science",
      status: "soon",
      color: "lavender",
      tilt: "-1.2deg",
      emoji: "⚛️",
      timeline: "coming soon",
      meta: "vote on TG",
      foot: "Numericals + PYQs"
    },
    {
      id: "chemistry",
      name: "Chemistry",
      fullName: "Organic, Inorganic & Physical",
      category: "Science",
      status: "soon",
      color: "mint",
      tilt: "0.9deg",
      emoji: "🧪",
      timeline: "coming soon",
      meta: "vote on TG",
      foot: "Reactions sheet"
    },
    {
      id: "biology",
      name: "Biology",
      fullName: "NCERT Line-by-Line Biology",
      category: "Science",
      status: "soon",
      color: "yellow",
      tilt: "-1.2deg",
      emoji: "🧬",
      timeline: "coming soon",
      meta: "vote on TG",
      foot: "Diagrams + MCQs"
    }
  ],

  roadmaps: {
    english: {
      id: "english",
      title: "English Language",
      tag: "Language (Section IA)",
      timeline: "2–3 Months (Self-Paced)",
      marks: "250 Marks · 50 MCQs · 60 min",
      summary:
        "Zero-cost roadmap separating daily RC habits (auto-resetting streaks) from one-time Vocab & Grammar milestones—plus exam-day traps from recent shifts.",
      modules: [
        {
          id: "rc",
          emoji: "🧠",
          title: "1. Reading Comprehension (RC) Daily Drill",
          subtitle: "Recurring daily habit · resets automatically at midnight",
          badge: "CUET-Level RC Mocks: Coming Soon",
          note:
            "Afterboards RCs are tougher than actual CUET level—do not get demotivated if you score low at first. Once you handle that level, real CUET RCs will feel much easier.",
          checklist: [
            {
              id: "en-rc-1",
              type: "daily",
              text: "Attempt daily free RCs on Afterboards without skipping days",
              linkLabel: "open Afterboards daily RC ↗",
              linkUrl: "https://www.afterboards.in/"
            },
            {
              id: "en-rc-2",
              type: "daily",
              text: "Log every wrong inference/tone question inside a mistake notebook",
              linkLabel: null,
              linkUrl: null
            }
          ]
        },
        {
          id: "vocab",
          emoji: "📚",
          title: "2. Vocabulary (High-Frequency First)",
          subtitle: "Learn repeated words first, then deepen with root words",
          badge: "Free PDF Included",
          note:
            "Do not open a giant dictionary on Day 1. Lock in the Top 100 repeated exam words first, then move session-by-session through Word Power Made Easy.",
          checklist: [
            {
              id: "en-vb-1",
              text: "Step 1: Search & complete 'Top 100 Repeated Vocabularies for CUET/SSC' videos",
              linkLabel: "search Top 100 vocab on YouTube ↗",
              linkUrl: "https://www.youtube.com/results?search_query=top+100+repeated+vocabulary+CUET+SSC"
            },
            {
              id: "en-vb-2",
              text: "Step 2: Read Word Power Made Easy PDF consistently (root-word method)",
              linkLabel: "open free PDF on Google Drive ↗",
              linkUrl: "https://drive.google.com/file/d/1vtbuGi6CNRqLcCR6_Svq098Vwz5YxX-E/view?usp=drivesdk"
            },
            {
              id: "en-vb-3",
              text: "Revise synonyms, antonyms, idioms & phrasal verbs every weekend",
              linkLabel: null,
              linkUrl: null
            }
          ]
        },
        {
          id: "grammar",
          emoji: "✍️",
          title: "3. Grammar & Verbal Ability",
          subtitle: "Clear concepts once, then drill questions heavily",
          badge: "Free YouTube Playlist",
          note:
            "If you finish the main playlist and still struggle with questions or need deeper clarity on any rule, switch immediately to Rani Ma'am's One-Shot lectures for backup.",
          checklist: [
            {
              id: "en-gr-1",
              text: "Step 1: Finish the core free Grammar YouTube playlist",
              linkLabel: "open Grammar playlist on YouTube ↗",
              linkUrl: "https://youtube.com/playlist?list=PLAn9Mmr_eHpA&si=i4UNoMHS7LlZ282U"
            },
            {
              id: "en-gr-2",
              text: "Step 2: Practice topic-wise questions (error spotting, rearrangement, active/passive, narration)",
              linkLabel: null,
              linkUrl: null
            },
            {
              id: "en-gr-3",
              text: "Backup: Watch Rani Ma'am's One-Shot lectures for any shaky grammar topic",
              linkLabel: "find Rani Ma'am one-shots on YouTube ↗",
              linkUrl: "https://www.youtube.com/results?search_query=Rani+Mam+English+one+shot+CUET"
            }
          ]
        },
        {
          id: "practice",
          emoji: "📲",
          title: "4. Free Practice PDFs & Daily Drills",
          subtitle: "Keep daily momentum without buying paid batches",
          badge: "Telegram Exclusive",
          note:
            "Curated practice PDFs drop directly inside CUET Buddy Official on Telegram while interactive CUET-level RC mocks are being built for this site.",
          checklist: [
            {
              id: "en-pr-1",
              text: "Join @cuetbuddyofficial & download free English practice PDFs",
              linkLabel: "open Telegram channel ↗",
              linkUrl: "https://t.me/cuetbuddyofficial"
            },
            {
              id: "en-pr-2",
              text: "Run timed 60-minute, 50-question practice sets once concepts feel solid",
              linkLabel: null,
              linkUrl: null
            }
          ]
        }
      ],
      pacePlan: [
        {
          phase: "Weeks 1–4",
          title: "Concept Base",
          desc: "Start daily Afterboards RCs, finish Top 100 repeated vocab, and complete the first half of the Grammar playlist."
        },
        {
          phase: "Weeks 5–8",
          title: "Depth & Drills",
          desc: "Finish Grammar + Rani Ma'am backups, build Word Power Made Easy sessions, and solve Telegram practice PDFs."
        },
        {
          phase: "Weeks 9–12",
          title: "Speed & Error Log",
          desc: "Shift to timed mixed drills, revisit weak grammar/vocab rules from your mistake journal, and tighten elimination."
        }
      ],
      examTips: [
        {
          title: "Respect Shift Variety",
          desc: "Different 2026 shifts swung heavily between vocabulary/idioms and grammar/error detection/rearrangement/phrasal verbs. Prep all three pillars evenly."
        },
        {
          title: "Don't Leave English for Last",
          desc: "Many aspirants assume English is easy and start late, then lose marks on tone, inference & subtle rules. Daily habit beats cramming."
        },
        {
          title: "Avoid Keyword-Matching in RCs",
          desc: "Skimming passages just for matching words often backfires on inference and tone questions. Read for the main idea before locking an answer."
        },
        {
          title: "Solve Easy Questions First",
          desc: "In a tight 60-minute window, clear quick vocab and grammar questions early instead of stalling on one tough passage or para jumble."
        },
        {
          title: "Maintain a Mistake Journal",
          desc: "After every RC drill or timed mock, log each wrong answer and the reason behind it so you stop repeating the same traps."
        },
        {
          title: "Weigh Every Guess Carefully",
          desc: "With all 50 questions compulsory and a −1 penalty for wrong answers (0 for unattempted), rely on smart elimination over blind guessing."
        }
      ]
    }
  },

  quiz: {
    steps: [
      {
        key: "stream",
        stepLabel: "question 1 of 3",
        title: "what is your Class 12 stream?",
        options: [
          { value: "commerce", label: "📊 Commerce (with/without Maths)" },
          { value: "humanities", label: "🏛️ Humanities / Arts" },
          { value: "pcm", label: "⚛️ Science (PCM)" },
          { value: "pcb", label: "🧬 Science (PCB)" }
        ]
      },
      {
        key: "goal",
        stepLabel: "question 2 of 3",
        title: "what degree lane are you eyeing?",
        options: [
          { value: "mgmt", label: "💼 BMS / BBA / BFIA / IPM-style" },
          { value: "bcom", label: "🧾 B.Com (Hons) / B.Com Prog" },
          { value: "econ", label: "📈 Economics (Hons)" },
          { value: "ba_bsc", label: "🎓 BA / B.Sc (Hons) or Exploring" }
        ]
      },
      {
        key: "hours",
        stepLabel: "question 3 of 3",
        title: "how much daily CUET prep time fits right now?",
        options: [
          { value: "1-2", label: "⏱️ 1–2 hrs (balancing boards)" },
          { value: "3-4", label: "🔥 3–4 hrs (steady pace)" },
          { value: "5+", label: "🚀 5+ hrs (all-in prep)" }
        ]
      }
    ]
  },

  faqCategories: [
    "all",
    "english & RCs",
    "domain subjects",
    "general test",
    "free mocks",
    "subject mapping"
  ],

  faqs: [
    {
      cat: "domain subjects",
      q: "When will the other CUET subject roadmaps go live?",
      a: "CUET Buddy v1 is launching with English live today. Instead of rushing half-baked guides, we are dropping 1–2 new subjects every couple of days—starting with whichever subject gets the most votes in the poll on <a href='https://t.me/cuetbuddyofficial' target='_blank' rel='noopener noreferrer'>@cuetbuddyofficial</a>."
    },
    {
      cat: "subject mapping",
      q: "Is this built on the CUET UG 2027 syllabus?",
      a: "Not officially yet—NTA has not released the CUET UG 2027 bulletin or syllabus yet. All roadmaps and the score calculator follow the CUET UG 2026 pattern (50 compulsory MCQs, 60 minutes, +5 / −1, 250 marks per subject), and we will update immediately once NTA publishes the 2027 notice."
    },
    {
      cat: "free mocks",
      q: "Is CUET Buddy completely free?",
      a: "Yes. Every roadmap focuses on zero-cost YouTube lectures, free practice portals, open PDFs, and curated sheets shared on <a href='https://t.me/cuetbuddyofficial' target='_blank' rel='noopener noreferrer'>Telegram</a> and our <a href='https://whatsapp.com/channel/0029VbDGmejKLaHtBT8uQx3f' target='_blank' rel='noopener noreferrer'>WhatsApp Channel</a>."
    },
    {
      cat: "english & RCs",
      q: "Why do RC items have a 'Mark Today Done' button instead of checkboxes?",
      a: "Reading Comprehension and mistake-notebook logging are daily habits, not one-time chapters. Tapping 'Mark Today Done' logs your daily streak and resets automatically at midnight so you never forget tomorrow's drill. Click it again the same day if you tapped by mistake."
    },
    {
      cat: "english & RCs",
      q: "Afterboards RCs feel tougher than CUET—should I stop?",
      a: "No! Afterboards RCs are intentionally higher than typical CUET level. Scoring low at first is completely normal—stick with them daily, log your inference/tone errors, and actual CUET passages will feel much easier."
    },
    {
      cat: "english & RCs",
      q: "My English grammar basics are weak. What order should I follow?",
      a: "First watch the linked concept playlist from start to finish and solve topic-wise questions. Whenever a topic still feels shaky, watch Rani Ma'am's One-Shot lectures on YouTube for backup, then practice with Telegram PDFs."
    },
    {
      cat: "free mocks",
      q: "Where are the CUET-level mocks and practice PDFs?",
      a: "Free practice PDFs are available on <a href='https://t.me/cuetbuddyofficial' target='_blank' rel='noopener noreferrer'>@cuetbuddyofficial</a>. Interactive CUET-level RC mocks are planned to launch right here on CUET Buddy next."
    },
    {
      cat: "general test",
      q: "Do I need to take General Aptitude Test (GAT)?",
      a: "It depends on your target university and degree. For instance, programs like BMS/BBA/BFIA at DU typically require Language + Mathematics/Applied Maths + GAT, while many pure Hons courses skip GAT. Always double-check your exact college's official admission bulletin."
    },
    {
      cat: "subject mapping",
      q: "What is the marking scheme per subject?",
      a: "Under the CUET UG 2026 pattern: 50 compulsory questions, 60 minutes per paper, +5 for every right answer, −1 for every wrong answer, and 0 for unattempted (250 marks total per subject). Try the calculator on the Roadmap tab!"
    },
    {
      cat: "domain subjects",
      q: "Can I use CUET Buddy like a mobile app?",
      a: "Yes. Open this site in Chrome on Android, tap the menu (three dots), and choose 'Add to Home screen' / 'Install app'—it opens cleanly without the browser bar and saves your checklist and streaks locally on your device."
    },
    {
      cat: "domain subjects",
      q: "How can I contact the founder or suggest a free resource?",
      a: "Reach Jatin Verma directly on <a href='https://t.me/jatinvermaz1' target='_blank' rel='noopener noreferrer'>Telegram (@jatinvermaz1)</a> or <a href='https://wa.me/919625597599?text=Hi%20Jatin%2C%20I%20visited%20CUET%20Buddy%20and%20have%20a%20suggestion.' target='_blank' rel='noopener noreferrer'>WhatsApp (+91 96255 97599)</a>."
    }
  ]
};
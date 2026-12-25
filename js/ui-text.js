// =============================================================
// ui-text.js — the small words on the site (menus, buttons,
// headings) in both languages. The chapter content is NOT here;
// that lives in chapters.js.
//
// In the HTML, an element like <h2 data-text="aboutTitle"></h2>
// gets filled with UI_TEXT.aboutTitle in the chosen language.
// =============================================================

const UI_TEXT = {
  // ----- Header & menu -----
  siteTitle:   { en: "Co-Intelligence Book Summary", my: "Co-Intelligence စာအုပ် အနှစ်ချုပ်" },
  navHome:     { en: "Home",     my: "ပင်မစာမျက်နှာ" },
  navChapters: { en: "Chapters", my: "အခန်းများ" },
  navGlossary: { en: "Glossary", my: "ဝေါဟာရများ" },
  langButton:  { en: "မြန်မာ",   my: "English" }, // shows the OTHER language

  // ----- Home: cover -----
  coverKicker: { en: "Book summary · English + မြန်မာ", my: "စာအုပ် အနှစ်ချုပ် · English + မြန်မာ" },
  coverSub:    { en: "Living and working with AI", my: "AI နဲ့ အတူ နေထိုင်ခြင်း၊ အလုပ်လုပ်ခြင်း" },
  heroTitle: {
    en: "A friendly, chapter-by-chapter summary of Ethan Mollick's book, in English and Burmese.",
    my: "Ethan Mollick ရဲ့ စာအုပ်ကို အခန်းလိုက် လွယ်လွယ်ကူကူ အနှစ်ချုပ်ထားပါတယ်။ English နဲ့ မြန်မာ နှစ်ဘာသာနဲ့ ဖတ်နိုင်ပါတယ်။",
  },
  startReading: { en: "Start reading", my: "စဖတ်မယ်" },

  // ----- Home: the two sides -----
  sideHuman: { en: "Human side", my: "လူ့ဘက်" },
  sideAI:    { en: "AI side",    my: "AI ဘက်" },
  aboutTitle: { en: "About the book", my: "စာအုပ်အကြောင်း" },
  bookIntro: {
    en: "Co-Intelligence: Living and Working with AI is a 2024 book by Ethan Mollick, a professor at the Wharton School. It looks at how people can work together with AI, not against it. These pages are chapter-by-chapter notes, written in my own words.",
    my: "Co-Intelligence: Living and Working with AI ဟာ Wharton School က ပါမောက္ခ Ethan Mollick ရေးတဲ့ ၂၀၂၄ ခုနှစ်ထုတ် စာအုပ်ပါ။ AI ကို ရန်သူလို မမြင်ဘဲ AI နဲ့ ဘယ်လို ပူးပေါင်းလုပ်ကိုင်နိုင်မလဲ ဆိုတာကို ရှင်းပြထားပါတယ်။ ဒီစာမျက်နှာတွေက ကျွန်မ ကိုယ်တိုင် အခန်းလိုက် ရေးထားတဲ့ မှတ်စုတွေ ဖြစ်ပါတယ်။",
  },
  coverCredit: {
    en: "Book cover © the publisher, shown for review.",
    my: "စာအုပ်မျက်နှာဖုံး © ထုတ်ဝေသူ (မိတ်ဆက်ရန်အတွက်သာ ပြသထားပါတယ်)",
  },
  disclaimer: {
    en: "These notes are based on the book \"Co-Intelligence: Living and Working with AI\" by Ethan Mollick, published in 2024, and were put together for my own personal learning.\n\nAll ideas and original thinking in these notes belong to the author, and full copyright and credit remain with him. These notes are not a replacement for the official book; they are only a summary and my personal reflections for self-study. Some meanings may be lost or contain mistakes in the translation or summary.",
    my: "ဤမှတ်စုများသည် Ethan Mollick ရေးသားပြီး ၂၀၂၄ ခုနှစ်တွင် ထုတ်ဝေခဲ့သော Co-Intelligence: Living and Working with AI စာအုပ်ကို အခြေခံ၍ ကိုယ်ပိုင်လေ့လာသင်ယူမှုအတွက် ပြန်လည်စုစည်းထားခြင်း ဖြစ်ပါသည်။\n\nဤမှတ်စုများတွင် ဖော်ပြထားသော အယူအဆများနှင့် မူရင်းအတွေးအခေါ်များ၏ မူပိုင်ခွင့်နှင့် ဂုဏ်ပုဒ်သည် စာရေးသူထံတွင်သာ ရှိပါသည်။ ဤမှတ်စုများသည် တရားဝင်ထုတ်ဝေထားသော စာအုပ်၏ အစားထိုးမဟုတ်ဘဲ ကိုယ်ပိုင်လေ့လာမှုအတွက် ရည်ရွယ်ထားသော အကျဉ်းချုပ်နှင့် အတွေးအမြင်များသာ ဖြစ်ပါသည်။ ဘာသာပြန်ခြင်း သို့မဟုတ် အကျဉ်းချုပ်ခြင်းတွင် အဓိပ္ပာယ်လွဲမှားမှုနှင့် အမှားအယွင်းအချို့ ပါဝင်နိုင်ပါသည်။",
  },
  readBook: {
    en: "📖 Enjoyed these notes? Please read the full book, \"Co-Intelligence\" by Ethan Mollick, for all the stories, research and ideas.",
    my: "📖 ဒီမှတ်စုတွေကို သဘောကျရင် ဇာတ်လမ်းတွေ၊ သုတေသနတွေနဲ့ အတွေးအခေါ်တွေ အပြည့်အစုံကို သိနိုင်ဖို့ Ethan Mollick ရေးတဲ့ \"Co-Intelligence\" စာအုပ် အပြည့်အစုံကို ဖတ်ကြည့်ပါ။",
  },
  howTitle: { en: "How to read this site", my: "ဒီဝဘ်ဆိုက်ကို ဘယ်လိုဖတ်မလဲ" },
  howSteps: {
    en: [
      "Pick a chapter from the map below.",
      "Read the big idea first, then the key lessons.",
      "Meet a new tech word? Look it up in the glossary.",
      "Switch between English and မြန်မာ at the top, anytime.",
    ],
    my: [
      "အောက်က မြေပုံထဲက အခန်းတစ်ခန်းကို ရွေးပါ။",
      "အဓိက အတွေးအခေါ်ကို အရင်ဖတ်ပြီး သင်ခန်းစာတွေကို ဆက်ဖတ်ပါ။",
      "နည်းပညာ စကားလုံးအသစ် တွေ့ရင် ဝေါဟာရ စာမျက်နှာမှာ ကြည့်ပါ။",
      "အပေါ်က English / မြန်မာ ခလုတ်နဲ့ ဘာသာစကားကို အချိန်မရွေး ပြောင်းနိုင်ပါတယ်။",
    ],
  },

  // ----- Home: chapter map -----
  mapTitle: { en: "The chapter map", my: "အခန်းများ မြေပုံ" },
  mapIntro: {
    en: "An introduction, two parts, nine chapters. Finished chapters light up.",
    my: "နိဒါန်း တစ်ခု၊ အပိုင်း ၂ ပိုင်း၊ အခန်း ၉ ခန်း။ ဖတ်ပြီးတဲ့ အခန်းတွေ လင်းလာပါမယ်။",
  },
  progressText: {
    en: "{done} of {total} done",
    my: "{total} ခုထဲက {done} ခု ပြီးပါပြီ",
  },
  part1: { en: "Part I", my: "အပိုင်း ၁" },
  part2: { en: "Part II", my: "အပိုင်း ၂" },
  chapterLabel: { en: "Chapter", my: "အခန်း" },
  introLabel:   { en: "Introduction", my: "နိဒါန်း" },
  startHere:    { en: "Start here", my: "ဒီကနေ စပါ" },
  chapterCount: { en: "{n} chapters", my: "အခန်း {n} ခန်း" },
  statusDone: { en: "Read it", my: "ဖတ်ရန်" },
  statusSoon: { en: "Coming soon", my: "မကြာခင် လာပါမယ်" },

  // ----- Chapter page -----
  comingSoon: {
    en: "Coming soon: still reading 📖",
    my: "မကြာခင် လာပါမယ်။ ဖတ်နေဆဲပါ 📖",
  },
  comingSoonNote: {
    en: "I haven't finished this chapter yet. Check back later!",
    my: "ဒီအခန်းကို မဖတ်ရသေးပါဘူး။ နောက်မှ ပြန်လာကြည့်ပါနော်။",
  },
  inThisChapter: { en: "In this chapter", my: "ဒီအခန်းထဲမှာ" },
  secBigIdea:   { en: "Big idea", my: "အဓိက အတွေးအခေါ်" },
  secLessons:   { en: "Key lessons", my: "အဓိက သင်ခန်းစာများ" },
  secTerms:     { en: "Tech terms explained simply", my: "နည်းပညာ ဝေါဟာရများကို လွယ်လွယ်ရှင်းပြချက်" },
  secCoIntel:   { en: "How to be a co-intelligence", my: "AI နဲ့ ပူးပေါင်းဆောင်ရွက်ပုံ" },
  secReflection:{ en: "My reflection", my: "ကျွန်မရဲ့ အတွေး" },
  secQuestions: { en: "Questions I still have", my: "မေးစရာ ကျန်နေသေးတာတွေ" },
  notWrittenYet: {
    en: "Not written yet in this language.",
    my: "ဒီဘာသာစကားနဲ့ မရေးရသေးပါ။",
  },
  prevChapter: { en: "← Previous", my: "← ရှေ့အခန်း" },
  nextChapter: { en: "Next →",     my: "နောက်အခန်း →" },
  upNext:      { en: "Up next",    my: "နောက်ထပ် ဖတ်ရန်" },
  backHome:    { en: "Back to the chapter map", my: "အခန်းများ မြေပုံကို ပြန်သွားရန်" },
  finished:    { en: "You reached the end of the book", my: "စာအုပ်ရဲ့ အဆုံးကို ရောက်ပါပြီ" },
  notFound:    { en: "Chapter not found.", my: "အခန်းကို ရှာမတွေ့ပါ။" },

  // ----- Glossary page -----
  glossaryTitle: { en: "Glossary", my: "ဝေါဟာရများ" },
  glossaryIntro: {
    en: "All the tech terms from my chapter notes, explained in plain words.",
    my: "အခန်းမှတ်စုတွေထဲက နည်းပညာ ဝေါဟာရအားလုံးကို လွယ်လွယ်ကူကူ ရှင်းပြထားပါတယ်။",
  },
  glossaryEmpty: {
    en: "No terms yet. They will appear here as I finish each chapter 📖",
    my: "ဝေါဟာရ မရှိသေးပါ။ အခန်းတစ်ခန်းပြီးတိုင်း ဒီမှာ ပေါ်လာပါမယ် 📖",
  },
  fromChapter: { en: "From chapter", my: "အခန်း" },
  searchPlaceholder: { en: "Search a term, e.g. LLM", my: "ဝေါဟာရ ရှာရန် (ဥပမာ LLM)" },
  noMatch: { en: "No matching terms.", my: "ကိုက်ညီတဲ့ ဝေါဟာရ မတွေ့ပါ။" },

  // ----- Footer -----
  footer: {
    en: "Built after hours by Girl in the Loop · In The Loop Studio",
    my: "Built after hours by Girl in the Loop · In The Loop Studio",
  },
  footerCredit: {
    en: "Based on \"Co-Intelligence: Living and Working with AI\" by Ethan Mollick (2024). All credit for the book's ideas goes to the author. Unofficial personal notes; may contain mistakes.",
    my: "Ethan Mollick ရေးသားတဲ့ \"Co-Intelligence: Living and Working with AI\" (၂၀၂၄) စာအုပ်ကို အခြေခံထားပါတယ်။ စာအုပ်ပါ အတွေးအခေါ်တွေရဲ့ credit အားလုံးဟာ စာရေးဆရာ ပိုင်ပါတယ်။ တရားဝင် မဟုတ်တဲ့ ကိုယ်ပိုင်မှတ်စုများဖြစ်ပြီး အမှားပါနိုင်ပါတယ်။",
  },
};

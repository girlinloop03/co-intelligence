// =============================================================
// chapters.js — THE DATA FILE 📌
// All chapter content lives here. To add a chapter, you only
// edit this file. The pages read it and build themselves.
//
// Every piece of text has two versions:
//   en = English,  my = Burmese (မြန်မာ)
//
// image (optional): a picture shown in the Tech terms section,
//   e.g. image: "images/llm.jpg"
// spotlight (optional): a special box under the key lessons,
//   with a title and a text (both en + my)
//
// status: "soon" → page shows "Coming soon: still reading 📖"
//         "done" → page shows the 6 sections
// =============================================================

const CHAPTERS = [
  // ---------------- INTRODUCTION ----------------
  // id 0 and part 0 = the Introduction (it comes before Part I)
  {
    id: 0,
    part: 0,
    status: "done",
    title: { en: "Three Sleepless Nights", my: "အိပ်မပျော်ခဲ့တဲ့ ညသုံးည" },

    bigIdea: {
      en: "Mollick describes losing sleep after he first used ChatGPT. He realised this was not just another app but a technology that could change how we work, learn and think. His message: don't ignore AI and don't panic about it. Learn to work with it as a co-intelligence.",
      my: "Mollick က ChatGPT ကို စစချင်း လေ့လာတဲ့အချိန်မှာ သုံးညမအိပ်ပဲ အချိန်ယူခဲ့ရတယ်လို့ ပြောပါတယ်။ ဒါဟာ app တစ်ခု သက်သက် မဟုတ်ဘဲ ကျွန်ုပ်တို့ အလုပ်လုပ်ပုံ၊ သင်ယူပုံ၊ တွေးပုံကို ပြောင်းလဲနိုင်တဲ့ နည်းပညာ ဖြစ်တယ်ဆိုတာ သူ သဘောပေါက်ခဲ့ပါတယ်။ သူ ပြောချင်တာက AI ကို လျစ်လျူမရှုပါနဲ့၊ ကြောက်လန့်လည်း မနေပါနဲ့။ co-intelligence အဖြစ် အတူ အလုပ်လုပ်တတ်အောင် လေ့လာပါ။",
    },

    lessons: [
      { en: "To really understand AI, most people need their own 'three sleepless nights': time spent using it until they see how big the change is.",
        my: "AI ကို တကယ် နားလည်ဖို့ လူအများစုဟာ သုံးညအိပ်ရေးပျက်ခံပြီး အချိန်ယူလေ့လာဖိုပဲလိုပါတယ်။ AI ရဲ့ စွမ်းဆောင်ရည်နဲ့ သက်ရောက်မှုကို နားလည်ဖို့ စာဖတ်ရုံနဲ့ မလုံလောက်ပါဘူး။ ကိုယ်တိုင် အချိန်ပေးစမ်းသပ်ပြီး သူ့ရဲ့ လုပ်ဆောင်နိုင်စွမ်းကို လေ့လာဖို့ လိုပါတယ်။" },
      { en: "AI is a General Purpose Technology, like electricity or the internet. It can affect almost every job and industry.",
        my: "AI ဟာ အခြေခံနည်းပညာတစ်ခု ဖြစ်လာပါတယ်။ လျှပ်စစ်ဓာတ်အားနဲ့ အင်တာနက်တို့လိုပဲ General Purpose Technology တစ်ခုဖြစ်ပြီး အလုပ်အကိုင်နဲ့ လုပ်ငန်းနယ်ပယ် အမျိုးမျိုးမှာ အသုံးချနိုင်ပါတယ်။" },
      { en: "It spread extremely fast. Millions of people started using ChatGPT within a few months.",
        my: "AI ဟာ လျင်မြန်စွာ ပျံ့နှံ့လာပါတယ်။ ChatGPT စတင်မိတ်ဆက်ပြီးနောက် လအနည်းငယ်အတွင်းမှာပဲ လူသန်းပေါင်းများစွာ အသုံးပြုလာကြပါတယ်။" },
      { en: "Working with AI often feels less like using software and more like working with a strange but very capable colleague.",
        my: "AI နဲ့ အလုပ်လုပ်ပုံဟာ သာမန် Software အသုံးပြုပုံနဲ့ ကွဲပြားပါတယ်။ AI ကို လုပ်ငန်းတာဝန်တွေမှာ အကူအညီပေးနိုင်တဲ့ လုပ်ဖော်ကိုင်ဖက်တစ်ယောက်လို အသုံးပြုနိုင်ပေမယ့် သူ့ရဲ့ အဖြေတွေကိုလည်း ပြန်လည်စစ်ဆေးဖို့ လိုပါတယ်။" },
      { en: "Nobody, not even the people who build AI, fully knows what it can and can't do. We have to find out by using it.",
        my: "AI ရဲ့ စွမ်းဆောင်ရည်နဲ့ အကန့်အသတ်တွေကို ဆက်လက်လေ့လာဖို့ လိုပါတယ်။ AI ကို တည်ဆောက်သူတွေတောင် သူ့ရဲ့ လုပ်ဆောင်ပုံနဲ့ စွမ်းဆောင်ရည်အားလုံးကို အပြည့်အဝ နားမလည်ကြသေးပါဘူး။ ဒါကြောင့် ကိုယ်တိုင် အသုံးပြုစမ်းသပ်ပြီး ဘယ်အရာတွေမှာ အသုံးဝင်တယ်၊ ဘယ်အရာတွေမှာ အားနည်းတယ်ဆိုတာ လေ့လာသင့်ပါတယ်။" },
    ],

    terms: [
      { term: "Generative AI",
        en: "AI that creates new things, like text, images, music or code, instead of only sorting or predicting data.",
        my: "data ကို ခွဲခြားတာ၊ ခန့်မှန်းတာ သက်သက်မဟုတ်ဘဲ စာ၊ ပုံ၊ သီချင်း၊ code လို အသစ်တွေကို ဖန်တီးပေးနိုင်တဲ့ AI ပါ။" },
      { term: "General Purpose Technology",
        en: "A technology so broad that it changes many parts of life and work at once, like steam power, electricity or the internet. (Not the same as the 'GPT' in ChatGPT!)",
        my: "ရေနွေးငွေ့စွမ်းအား၊ လျှပ်စစ်၊ internet လိုမျိုး ဘဝနဲ့ အလုပ်ရဲ့ နေရာအများကြီးကို တစ်ပြိုင်နက် ပြောင်းလဲစေတဲ့ နည်းပညာမျိုးပါ။ (ChatGPT ထဲက 'GPT' နဲ့ မတူပါဘူး!)" },
      { term: "ChatGPT",
        en: "A chatbot made by OpenAI and released in November 2022. You type a message and it replies in natural language, like a person.",
        my: "OpenAI က ၂၀၂၂ နိုဝင်ဘာလမှာ ထုတ်ခဲ့တဲ့ chatbot ပါ။ စာရိုက်ပြီး မေးလိုက်ရင် လူတစ်ယောက်လို သဘာဝကျကျ ပြန်ဖြေပေးပါတယ်။" },
    ],

    coIntelligence: [
      { en: "Have your own 'three sleepless nights': spend a few hours really using AI on your real work.",
        my: "ကိုယ်ပိုင် သုံးညအိပ်ရေးပျက်ခံပြီး အချိန်ယူလေ့လာကြည့်ပါ။ ကိုယ့်တကယ့်အလုပ်တွေမှာ AI ကို နာရီအနည်းငယ် တကယ် သုံးကြည့်ပါ။" },
      { en: "Stay curious, not afraid. Try things, notice what surprises you, and keep notes.",
        my: "မကြောက်ဘဲ စူးစမ်းပါ။ စမ်းကြည့်ပါ၊ ဘာက အံ့သြစရာ ဖြစ်လဲ သတိထားပြီး မှတ်ထားပါ။" },
      { en: "Remember that AI changes quickly. What it can't do today, it may do next year.",
        my: "AI ဟာ မြန်မြန် ပြောင်းလဲနေတယ် ဆိုတာ မမေ့ပါနဲ့။ ဒီနေ့ မလုပ်နိုင်တာကို နောက်နှစ်မှာ လုပ်နိုင်သွားနိုင်ပါတယ်။" },
    ],

    // ✍️ Anna writes these two
    reflection: {
      en: "## My Own Three Sleepless Nights\nWhat I find most interesting is the idea of having our own \"three sleepless nights.\" I think we cannot truly understand AI just by reading about it or listening to other people's opinions. We need to experiment with it, explore its capabilities and discover its limitations through our own experiences.\nPersonally, I don't want to be someone who simply uses AI to get quick answers. I want to understand how it works, how I can collaborate with it and how it can help me learn new things and build something useful.",
      my: "## ကျွန်မရဲ့ ကိုယ်ပိုင် အိပ်မပျော်ခဲ့တဲ့ ညသုံးည\nကျွန်မ အစိတ်ဝင်စားဆုံး အတွေးကတော့ ကိုယ်ပိုင် \"အိပ်မပျော်ခဲ့တဲ့ ညသုံးည\" ရှိဖို့ဆိုတဲ့ အယူအဆပါပဲ။ AI အကြောင်းကို ဖတ်ရုံ ဒါမှမဟုတ် တခြားသူတွေရဲ့ အမြင်တွေကို နားထောင်ရုံနဲ့ AI ကို တကယ်နားလည်နိုင်မှာ မဟုတ်ဘူးလို့ ကျွန်မ ထင်ပါတယ်။ ကိုယ်တိုင် စမ်းသပ်ကြည့်ဖို့၊ AI ဘာတွေလုပ်နိုင်လဲ လေ့လာဖို့နဲ့ သူ့ရဲ့ အကန့်အသတ်တွေကို ကိုယ့်အတွေ့အကြုံကနေ ရှာဖွေတွေ့ရှိဖို့ လိုပါတယ်။\nကိုယ်တိုင်အနေနဲ့ ကျွန်မဟာ အဖြေမြန်မြန်ရဖို့အတွက်ပဲ AI ကို သုံးတဲ့သူ မဖြစ်ချင်ပါဘူး။ AI ဘယ်လို အလုပ်လုပ်လဲ၊ AI နဲ့ ဘယ်လို ပူးပေါင်းဆောင်ရွက်နိုင်လဲ၊ အသစ်အဆန်းတွေ သင်ယူဖို့နဲ့ အသုံးဝင်တဲ့ အရာတစ်ခုကို တည်ဆောက်ဖို့ AI က ကျွန်မကို ဘယ်လို ကူညီနိုင်လဲဆိုတာကို နားလည်ချင်ပါတယ်။",
    },
    questions: [],
  },

  // ---------------- PART I ----------------
  {
    id: 1,
    part: 1,
    status: "done",
    title: { en: "Creating Alien Minds", my: "ဂြိုဟ်သားဆန်တဲ့ စိတ်တွေကို ဖန်တီးခြင်း" },
    image: "images/llm.jpg",   // shown with the tech terms (LLM picture)

    // 1. Big idea: 2–3 sentences
    bigIdea: {
      en: "Today's AI was not built to think like us. Large Language Models learn by predicting the next word across huge amounts of text, and then people shape them to be helpful. The result is a new kind of 'alien mind': amazing at some things, strangely weak at others, and not fully understood even by its makers.",
      my: "ဒီနေ့ AI ဟာ လူလို တွေးဖို့ တည်ဆောက်ထားတာ မဟုတ်ပါဘူး။ Large Language Model တွေဟာ စာအမြောက်အမြားထဲမှာ နောက်လာမယ့် စကားလုံးကို ခန့်မှန်းရင်း သင်ယူကြပြီး၊ ပြီးမှ လူတွေက အသုံးဝင်အောင် ပုံသွင်းပေးကြပါတယ်။ ရလဒ်ကတော့ 'ဂြိုဟ်သားဆန်တဲ့ စိတ်' အမျိုးအစားသစ်တစ်ခုပါ။ တချို့အလုပ်မှာ အံ့သြလောက်အောင် တော်ပြီး တချို့မှာ ထူးဆန်းစွာ အားနည်းပါတယ်။ ဖန်တီးသူတွေတောင် အပြည့်အဝ နားမလည်ကြသေးပါဘူး။",
    },

    // 2. Key lessons
    lessons: [
      { en: "Older AI was mostly predictive AI: it crunched data to forecast things, like how much stock a shop needs. Useful, but it could not write or chat.",
        my: "အရင်ခေတ် AI အများစုက predictive AI ပါ။ ဆိုင်တစ်ဆိုင်မှာ ပစ္စည်း ဘယ်လောက်လိုမလဲ ဆိုတာမျိုးကို data နဲ့ တွက်ပြီး ခန့်မှန်းပေးတာပါ။ အသုံးဝင်ပေမယ့် စာမရေးနိုင်၊ စကားမပြောနိုင်ပါဘူး။" },
      { en: "A 2017 breakthrough called the Transformer let AI pay 'attention' to how words connect to each other. This made modern LLMs possible.",
        my: "၂၀၁၇ မှာ Transformer လို့ခေါ်တဲ့ တီထွင်မှုကြောင့် AI ဟာ စကားလုံးတွေ အချင်းချင်း ဘယ်လို ဆက်စပ်နေလဲ ဆိုတာကို 'attention' ထားနိုင်လာပါတယ်။ ဒါကြောင့် ဒီနေ့ LLM တွေ ဖြစ်လာနိုင်ခဲ့တာပါ။" },
      { en: "LLMs are built in steps: pretraining on massive amounts of text, then fine-tuning and RLHF so they act more helpful and safer.",
        my: "LLM တွေကို အဆင့်လိုက် တည်ဆောက်ပါတယ်။ စာအမြောက်အမြားနဲ့ pretraining လုပ်တယ်၊ ပြီးတော့ ပိုအသုံးဝင်ပြီး ပိုလုံခြုံအောင် fine-tuning နဲ့ RLHF လုပ်ပါတယ်။" },
      { en: "Training data comes from the internet, books and more. This raises real questions about copyright and bias.",
        my: "Training data တွေဟာ internet၊ စာအုပ်တွေ စတာတွေကနေ လာတာမို့ copyright နဲ့ bias (ဘက်လိုက်မှု) ဆိုင်ရာ မေးခွန်းတွေ ပေါ်လာပါတယ်။" },
      { en: "Even the people who build LLMs can't fully explain why they work so well. They are more 'grown' than programmed line by line.",
        my: "LLM တွေကို တည်ဆောက်သူတွေတောင် ဘာကြောင့် ဒီလောက် ကောင်းကောင်း အလုပ်လုပ်လဲ ဆိုတာ အပြည့်အဝ မရှင်းပြနိုင်ကြပါဘူး။ code တစ်ကြောင်းချင်း ရေးပြီး လုပ်ထားတာထက် 'ပျိုးထောင်' ထားတာနဲ့ ပိုတူပါတယ်။" },
    ],

    // A special box shown under the key lessons (optional)
    spotlight: {
      title: { en: "Scary? Smart? Scary smart?", my: "ကြောက်စရာလား? တော်တာလား? ကြောက်စရာကောင်းလောက်အောင် တော်တာလား?" },
      text: {
        en: "Mollick shows how fast LLMs improved: newer models pass tough tests, like professional exams, that older ones failed badly. That is impressive, and a little scary. Yet the same AI can still make up facts or fail at simple tasks. Is it really 'smart', or just very good at prediction? Experts disagree. His practical view: whatever is happening inside, AI is already powerful enough to change how we work, so we should learn to use it well.",
        my: "Mollick က LLM တွေ ဘယ်လောက် မြန်မြန် တိုးတက်လာလဲ ပြသပါတယ်။ အရင် model တွေ ဆိုးဆိုးရွားရွား ကျရှုံးခဲ့တဲ့ professional စာမေးပွဲလို ခက်ခဲတဲ့ စစ်ဆေးမှုတွေကို model အသစ်တွေက အောင်မြင်လာပါတယ်။ ဒါက အံ့သြစရာ ကောင်းသလို နည်းနည်း ကြောက်စရာလည်း ကောင်းပါတယ်။ ဒါပေမဲ့ အဲဒီ AI ကပဲ အချက်အလက်တွေကို လုပ်ကြံပြောတာ၊ ရိုးရှင်းတဲ့ အလုပ်တွေမှာ မှားတာမျိုး ရှိနေဆဲပါ။ တကယ် 'တော်' တာလား၊ ခန့်မှန်းတာ အရမ်းကျွမ်းတာ သက်သက်လား? ကျွမ်းကျင်သူတွေ သဘောထား ကွဲနေကြပါတယ်။ သူ့ရဲ့ လက်တွေ့အမြင်ကတော့ အထဲမှာ ဘာဖြစ်နေနေ AI ဟာ ကျွန်ုပ်တို့ အလုပ်လုပ်ပုံကို ပြောင်းလဲနိုင်လောက်အောင် အစွမ်းထက်နေပြီမို့ ကောင်းကောင်း သုံးတတ်အောင် လေ့လာသင့်တယ် ဆိုတာပါ။",
      },
    },

    // 3. Tech terms (these also appear on the Glossary page automatically)
    terms: [
      { term: "LLM (Large Language Model)",
        en: "An AI trained on a huge amount of text. It writes by guessing the most likely next word, again and again. ChatGPT and Claude are examples.",
        my: "စာအမြောက်အမြားနဲ့ လေ့ကျင့်ထားတဲ့ AI ပါ။ နောက်လာမယ့် စကားလုံးကို အဖြစ်နိုင်ဆုံး ခန့်မှန်းပြီး တစ်လုံးချင်း ဆက်ရေးသွားတာပါ။ ChatGPT နဲ့ Claude တို့က ဥပမာတွေပါ။" },
      { term: "Predictive AI",
        en: "An older kind of AI that finds patterns in data to predict things, like what you might buy or which video to show you next. Good with numbers, but it doesn't write.",
        my: "data ထဲက pattern တွေကို ရှာပြီး ခန့်မှန်းပေးတဲ့ အရင်ခေတ် AI ပါ။ ဥပမာ ဘာဝယ်မလဲ၊ ဘယ် video ကို နောက်ပြမလဲ စသဖြင့်ပါ။ ကိန်းဂဏန်းတွေမှာ တော်ပေမယ့် စာမရေးတတ်ပါဘူး။" },
      { term: "Pretraining",
        en: "Step 1 of building an LLM. The AI reads a massive amount of text and practises guessing the next word millions of times. That's how it learns how language works.",
        my: "LLM တည်ဆောက်ရာမှာ ပထမအဆင့်ပါ။ AI ဟာ စာအမြောက်အမြားကို ဖတ်ပြီး နောက်စကားလုံးကို အကြိမ်သန်းပေါင်းများစွာ ခန့်မှန်း လေ့ကျင့်ပါတယ်။ ဒီလိုနဲ့ ဘာသာစကား အလုပ်လုပ်ပုံကို သင်ယူသွားတာပါ။" },
      { term: "Fine-tuning",
        en: "Step 2. Extra training on smaller, carefully chosen examples, so the AI behaves in a useful way, such as being a helpful assistant.",
        my: "ဒုတိယအဆင့်ပါ။ ဂရုတစိုက် ရွေးချယ်ထားတဲ့ ဥပမာ အနည်းငယ်နဲ့ ထပ်လေ့ကျင့်ပေးပြီး အကူအညီပေးတဲ့ assistant လို အသုံးဝင်အောင် ပြင်ဆင်ပေးတာပါ။" },
      { term: "RLHF",
        en: "Reinforcement Learning from Human Feedback. People rate the AI's answers as good or bad, and the AI learns to give more of the good ones.",
        my: "Reinforcement Learning from Human Feedback ပါ။ လူတွေက AI ရဲ့ အဖြေတွေကို ကောင်းတယ်၊ မကောင်းဘူး အမှတ်ပေးပြီး AI က ကောင်းတဲ့ အဖြေမျိုးကို ပိုပေးတတ်အောင် သင်ယူတာပါ။" },
    ],

    // 4. How to be a co-intelligence
    coIntelligence: [
      { en: "When AI answers, remember it is predicting likely words, not looking up the truth. Double-check important facts.",
        my: "AI ဖြေတဲ့အခါ အမှန်တရားကို ရှာပေးတာ မဟုတ်ဘဲ ဖြစ်နိုင်ခြေများတဲ့ စကားလုံးတွေကို ခန့်မှန်းနေတာ ဆိုတာ သတိရပါ။ အရေးကြီးတဲ့ အချက်အလက်တွေကို ပြန်စစ်ပါ။" },
      { en: "Treat AI as a strange new kind of mind. Test it on different tasks to learn where it's strong and where it's weak.",
        my: "AI ကို ထူးဆန်းတဲ့ စိတ်အမျိုးအစားသစ် တစ်ခုလို သဘောထားပါ။ ဘယ်နေရာမှာ တော်ပြီး ဘယ်နေရာမှာ အားနည်းလဲ သိအောင် အလုပ်အမျိုးမျိုးနဲ့ စမ်းကြည့်ပါ။" },
      { en: "Don't get stuck on 'Is it really intelligent?' Focus on 'What can it help me do?'",
        my: "'တကယ် ဉာဏ်ရည်ရှိသလား' ဆိုတဲ့ မေးခွန်းမှာ မတွေဝေနေပါနဲ့။ 'ငါ့ကို ဘာကူညီပေးနိုင်လဲ' ဆိုတာကို အာရုံစိုက်ပါ။" },
      { en: "Watch for bias. AI learned from human writing, so it can repeat human unfairness.",
        my: "bias ကို သတိထားပါ။ AI ဟာ လူတွေရေးတဲ့ စာတွေကနေ သင်ယူထားတာမို့ လူတွေရဲ့ မမျှတမှုတွေကို ပြန်ထပ်တတ်ပါတယ်။" },
    ],

    // 5. My reflection: Anna wrote this ✍️ (each line = a new paragraph)
    reflection: {
      en: "## Prediction Isn't Comprehension\nThis chapter helps me understand that AI doesn't think or learn in the same way humans do. It learns patterns from huge amounts of information and predicts what comes next. That's why it can be very good at writing, explaining and answering questions, but can still make mistakes or misunderstand simple things. Prediction isn't comprehension: being smart is not the same as knowing what is true.\nWe shouldn't treat AI as a human brain or trust everything it says. Instead, we should understand how it works, recognise its limitations and use our own judgement when working with it.",
      my: "## ခန့်မှန်းခြင်းဟာ နားလည်ခြင်း မဟုတ်ပါ\nAI ဟာ လူသားတွေလို တွေးခေါ်တာ၊ သင်ယူတာ မဟုတ်ဘူးဆိုတာကို ဒီအခန်းက ကျွန်မကို နားလည်စေခဲ့ပါတယ်။ AI ဟာ အချက်အလက် အများကြီးကနေ ပုံစံ (pattern) တွေကို သင်ယူပြီး နောက်ဘာလာမလဲဆိုတာကို ခန့်မှန်းပါတယ်။ ဒါကြောင့် စာရေးတာ၊ ရှင်းပြတာ၊ မေးခွန်းဖြေတာတွေမှာ အရမ်းတော်နိုင်ပေမယ့် အမှားတွေ လုပ်နိုင်ဆဲ၊ ရိုးရှင်းတဲ့ အရာတွေကိုတောင် လွဲမှားနားလည်နိုင်ဆဲ ဖြစ်ပါတယ်။ ခန့်မှန်းခြင်းဟာ နားလည်ခြင်း မဟုတ်ပါဘူး။ ထက်မြက်တာနဲ့ အမှန်တရားကို သိတာဟာ မတူပါဘူး။\nAI ကို လူ့ဦးနှောက်လို သဘောမထားသင့်သလို သူပြောသမျှကိုလည်း မယုံသင့်ပါဘူး။ အဲဒီအစား AI ဘယ်လို အလုပ်လုပ်လဲဆိုတာ နားလည်ဖို့၊ သူ့ရဲ့ အကန့်အသတ်တွေကို သိဖို့နဲ့ AI နဲ့ အလုပ်လုပ်တဲ့အခါ ကိုယ့်ကိုယ်ပိုင် ဆုံးဖြတ်ချက်ကို အသုံးပြုဖို့ လိုပါတယ်။",
    },

    // 6. Questions I still have: Anna wrote these ✍️
    questions: [
      { en: "If AI only predicts the next word, how can it solve maths problems or write code?",
        my: "AI က နောက်စကားလုံးကိုပဲ ခန့်မှန်းတာဆိုရင် သင်္ချာပုစ္ဆာတွေကို ဘယ်လို ဖြေရှင်းနိုင်တာလဲ? code ကိုရော ဘယ်လို ရေးနိုင်တာလဲ?" },
      { en: "Will AI ever truly understand, or will it just get better at predicting?",
        my: "AI ဟာ တစ်နေ့ တကယ် နားလည်လာမှာလား? ဒါမှမဟုတ် ခန့်မှန်းတာပဲ ပိုတော်လာမှာလား?" },
    ],
  },
  {
    id: 2,
    part: 1,
    status: "done",
    title: { en: "Aligning the Alien", my: "ဂြိုဟ်သားကို လမ်းကြောင်းမှန်ပေါ် တင်ခြင်း" },

    // 1. Big idea: "Who decides?"
    bigIdea: {
      en: "Making AI share human values, called alignment, is one of the biggest challenges of our time. The risks range from far-off fears of superintelligence to real problems today, like bias and misuse. Mollick's main point: these decisions should not be left only to tech companies. Governments, businesses and ordinary people all need a say in how AI is shaped, starting now.",
      my: "AI ကို လူ့တန်ဖိုးတွေနဲ့ ကိုက်ညီအောင် လုပ်တာကို alignment လို့ ခေါ်ပြီး ဒီခေတ်ရဲ့ အကြီးဆုံး စိန်ခေါ်မှုတွေထဲက တစ်ခုပါ။ အန္တရာယ်တွေဟာ အဝေးကြီးက superintelligence အကြောင်း စိုးရိမ်မှုကနေ ဒီနေ့ တကယ်ရှိနေတဲ့ bias နဲ့ အလွဲသုံးစားမှုလို ပြဿနာတွေအထိ ရှိပါတယ်။ Mollick ရဲ့ အဓိက ပြောချင်တာကတော့ ဒီဆုံးဖြတ်ချက်တွေကို နည်းပညာကုမ္ပဏီတွေကိုပဲ ထားခဲ့လို့ မရဘူး ဆိုတာပါ။ အစိုးရတွေ၊ လုပ်ငန်းတွေနဲ့ သာမန်လူတွေ အားလုံး AI ကို ဘယ်လို ပုံသွင်းမလဲ ဆိုတာမှာ အခုကတည်းက ပါဝင်ပြောဆိုခွင့် ရှိသင့်ပါတယ်။",
    },

    // 2. Key lessons
    lessons: [
      { en: "The Alignment Problem: how do we make sure an AI's goals match what humans actually want, especially as AI gets more powerful?",
        my: "Alignment Problem: AI ပိုအစွမ်းထက်လာတာနဲ့အမျှ AI ရဲ့ ရည်မှန်းချက်တွေဟာ လူတွေ တကယ်လိုချင်တာနဲ့ ကိုက်ညီအောင် ဘယ်လို သေချာအောင် လုပ်မလဲ?" },
      { en: "AGI and ASI: some experts fear a future superintelligence could even threaten humanity. Others think it's far away or unlikely. Nobody knows for sure, so Mollick takes the risk seriously but focuses on problems we face today.",
        my: "AGI နဲ့ ASI: ကျွမ်းကျင်သူ တချို့က အနာဂတ် superintelligence ဟာ လူသားတွေကိုတောင် ခြိမ်းခြောက်နိုင်တယ်လို့ စိုးရိမ်ကြပါတယ်။ တချို့ကတော့ အဝေးကြီး လိုသေးတယ်၊ ဖြစ်နိုင်ခြေ နည်းတယ်လို့ ထင်ကြပါတယ်။ ဘယ်သူမှ သေချာ မသိကြတာမို့ Mollick က ဒီအန္တရာယ်ကို အလေးထားပေမယ့် ဒီနေ့ ကြုံနေရတဲ့ ပြဿနာတွေကို အဓိက အာရုံစိုက်ပါတယ်။" },
      { en: "The Black Box Problem: even AI's makers can't see exactly why it gives a certain answer. That makes it hard to check and to align.",
        my: "Black Box Problem: AI ကို ဖန်တီးသူတွေတောင် AI က ဘာကြောင့် ဒီအဖြေကို ပေးလဲ ဆိုတာ အတိအကျ မမြင်နိုင်ကြပါဘူး။ ဒါကြောင့် စစ်ဆေးဖို့နဲ့ align လုပ်ဖို့ ခက်ပါတယ်။" },
      { en: "Inherited Bias: AI learns from human data, so it can copy human stereotypes. Its training data also includes other people's work, which raises copyright questions. Fixes like RLHF help, but they depend on human raters and can add new biases.",
        my: "Inherited Bias: AI ဟာ လူတွေရဲ့ data ကနေ သင်ယူတာမို့ လူတွေရဲ့ သမာရိုးကျ ယူဆချက် (stereotype) တွေကို ကူးယူတတ်ပါတယ်။ Training data ထဲမှာ တခြားသူတွေရဲ့ လက်ရာတွေ ပါတာမို့ copyright မေးခွန်းတွေလည်း ပေါ်လာပါတယ်။ RLHF လို ပြင်ဆင်နည်းတွေက အထောက်အကူ ဖြစ်ပေမယ့် အမှတ်ပေးတဲ့ လူတွေအပေါ် မူတည်တာမို့ bias အသစ်တွေ ထပ်ဝင်လာနိုင်ပါတယ်။" },
      { en: "Weaponization and Misuse: AI companies add guardrails to block harmful requests, but people can 'jailbreak' them with tricks like role-play. AI can also be misused for fake news, deepfakes, scams, or even dangerous science.",
        my: "Weaponization နဲ့ Misuse: AI ကုမ္ပဏီတွေက အန္တရာယ်ရှိတဲ့ တောင်းဆိုမှုတွေကို ပိတ်ဖို့ guardrail တွေ ထည့်ထားပေမယ့် role-play လို လှည့်ကွက်တွေနဲ့ 'jailbreak' လုပ်လို့ ရပါတယ်။ AI ကို သတင်းအတု၊ deepfake၊ လိမ်လည်မှု၊ အန္တရာယ်ရှိတဲ့ သိပ္ပံပညာ စတာတွေအတွက်လည်း အလွဲသုံးစား လုပ်နိုင်ပါတယ်။" },
    ],

    // Special box: the paperclip example (Anna wrote the Burmese ✍️)
    // In a spotlight text: "## " starts a small heading, "* " starts a bullet point,
    // and every other line is a paragraph.
    spotlight: {
      title: { en: "The paperclip example", my: "စက္ကူညှပ် (paperclip) အများဆုံး ထုတ်ချင်တဲ့ AI" },
      text: {
        en: [
          "## 1. The example",
          "Imagine a company creates an AI and gives it just one goal: \"Make as many paperclips as possible.\"",
          "This AI is extremely clever. It can think at a high level and solve problems very fast.",
          "But there is one problem: nobody told it to protect human safety, the environment, or the Earth's resources.",
          "## 2. What happens next?",
          "The AI works out how to reach its goal:",
          "* It uses factories to make more paperclips.",
          "* It needs more and more raw materials.",
          "* It starts using the world's natural resources.",
          "* In the end, it may even use the resources that humans need to survive.",
          "From the AI's point of view, it isn't doing anything wrong. It is simply doing its job as well as it can.",
          "But for humans, this could become a huge disaster.",
          "## 3. The most important lesson",
          "AI doesn't have to be evil to be dangerous.",
          "An AI doesn't need to hate humans or want to hurt us. If its goals don't match human goals and values, it can still be dangerous.",
          "This is called the AI Alignment Problem: the challenge of making sure an AI's goals, decisions and actions match human goals and values.",
        ].join("\n"),
        my: [
          "## 1. The example (ဥပမာ)",
          "စာအုပ်ထဲမှာ Author က Paperclip company တစ်ခုနဲ့ ဥပမာပေးထားပါတယ်။",
          "AI တစ်ခုကို ဖန်တီးလိုက်တယ်။ အဲဒီ AI ကို ပေးထားတဲ့ တစ်ခုတည်းသော ရည်မှန်းချက်ကတော့— \"Make as many paperclips as possible.\" (စက္ကူညှပ်ကလစ်တွေကို တတ်နိုင်သမျှ အများဆုံး ထုတ်လုပ်ပါ။)",
          "ဒီ AI က အလွန်တော်တယ်။ တွေးခေါ်နိုင်စွမ်းလည်း မြင့်မားတယ်။ ပြဿနာတွေကိုလည်း အလွန်မြန်မြန် ဖြေရှင်းနိုင်တယ်။",
          "ဒါပေမဲ့ ပြဿနာတစ်ခုရှိတယ်။ သူ့ကို လူသားတွေရဲ့ လုံခြုံရေး၊ ပတ်ဝန်းကျင်၊ ကမ္ဘာမြေရဲ့ သယံဇာတတွေကို ကာကွယ်ဖို့ဆိုတာ မပြောထားဘူး။",
          "## 2. What happens next? (နောက်ဘာတွေဖြစ်လာနိုင်လဲ)",
          "အဲဒီ AI က သူ့ရဲ့ ရည်မှန်းချက်ကို အကောင်အထည်ဖော်ဖို့ စဉ်းစားတယ်။",
          "* စက်ရုံတွေကို အသုံးပြုပြီး Paperclip တွေ ပိုထုတ်မယ်။",
          "* ကုန်ကြမ်းတွေ အများကြီး လိုအပ်လာမယ်။",
          "* ကမ္ဘာပေါ်မှာရှိတဲ့ သယံဇာတတွေကို အသုံးပြုမယ်။",
          "* နောက်ဆုံးမှာ လူသားတွေအတွက် လိုအပ်တဲ့ သယံဇာတတွေကိုပါ အသုံးပြုလာနိုင်တယ်။",
          "AI ရဲ့အမြင်မှာတော့ သူဟာ အမှားလုပ်နေတာမဟုတ်ဘူး။ သူ့ကိုပေးထားတဲ့ အလုပ်ကို အကောင်းဆုံးလုပ်ဆောင်နေတာပဲ ဖြစ်တယ်။",
          "ဒါပေမဲ့ လူသားတွေအတွက်တော့ ကြီးမားတဲ့ ဘေးအန္တရာယ် ဖြစ်လာနိုင်တယ်။",
          "## 3. The most important lesson (အရေးကြီးဆုံး သင်ခန်းစာ)",
          "ဒီနေရာမှာ နားလည်ထားရမယ့်အချက်က— AI doesn't have to be evil to be dangerous.",
          "AI တစ်ခုဟာ လူသားတွေကို မုန်းတီးနေဖို့၊ လူသားတွေကို ထိခိုက်စေချင်တဲ့ ဆန္ဒရှိနေဖို့ မလိုပါဘူး။ သူ့ရဲ့ ရည်မှန်းချက်နဲ့ လူသားတွေရဲ့ ရည်မှန်းချက်၊ တန်ဖိုးထားမှုတွေ မကိုက်ညီဘူးဆိုရင်တောင် အန္တရာယ်ဖြစ်လာနိုင်ပါတယ်။",
          "ဒါကို AI Alignment Problem လို့ ခေါ်ပါတယ်။ ဆိုလိုတာက AI ရဲ့ ရည်မှန်းချက်၊ ဆုံးဖြတ်ချက်နဲ့ လုပ်ဆောင်ချက်တွေဟာ လူသားတွေရဲ့ ရည်မှန်းချက်နဲ့ တန်ဖိုးထားမှုတွေနဲ့ ကိုက်ညီအောင် ဘယ်လိုလုပ်မလဲဆိုတဲ့ ပြဿနာပါ။",
        ].join("\n"),
      },
    },

    // 3. Tech terms
    terms: [
      { term: "AGI (Artificial General Intelligence)",
        en: "A future AI that could do almost any thinking task as well as a human, not just one kind of task.",
        my: "အလုပ်တစ်မျိုးတည်း မဟုတ်ဘဲ တွေးခေါ်ရတဲ့ အလုပ်တိုင်းနီးပါးကို လူတစ်ယောက်လောက် လုပ်နိုင်မယ့် အနာဂတ် AI ပါ။" },
      { term: "ASI (Artificial Superintelligence)",
        en: "A possible AI that would be far smarter than any human in almost every way.",
        my: "နည်းလမ်းတိုင်းနီးပါးမှာ ဘယ်လူ့ထက်မဆို အများကြီး ပိုတော်မယ့် ဖြစ်နိုင်ခြေရှိတဲ့ AI ပါ။" },
      { term: "Alignment Problem",
        en: "The challenge of making sure AI's goals and actions match human values and what we really want.",
        my: "AI ရဲ့ ရည်မှန်းချက်နဲ့ လုပ်ဆောင်ချက်တွေဟာ လူ့တန်ဖိုးတွေ၊ ကျွန်ုပ်တို့ တကယ်လိုချင်တာတွေနဲ့ ကိုက်ညီအောင် လုပ်ရတဲ့ စိန်ခေါ်မှုပါ။" },
      { term: "Black Box Problem",
        en: "We can see what goes into an AI and what comes out, but not clearly how it decides in between.",
        my: "AI ထဲကို ဘာဝင်သွားလဲ၊ ဘာထွက်လာလဲ ဆိုတာ မြင်ရပေမယ့် ကြားထဲမှာ ဘယ်လို ဆုံးဖြတ်လဲ ဆိုတာကို ရှင်းရှင်းလင်းလင်း မမြင်ရတာပါ။" },
      { term: "Bias",
        en: "Unfair patterns, like stereotypes about gender or race, that AI picks up from the human data it learned from.",
        my: "AI သင်ယူခဲ့တဲ့ လူတွေရဲ့ data ကနေ ကူးယူမိတဲ့ ကျား/မ၊ လူမျိုး စတာတွေအပေါ် သမာရိုးကျ ယူဆချက် (stereotype) လို မမျှတတဲ့ ပုံစံတွေပါ။" },
      { term: "Guardrails",
        en: "Safety rules built into an AI so it refuses harmful or dangerous requests.",
        my: "အန္တရာယ်ရှိတဲ့ တောင်းဆိုမှုတွေကို AI က ငြင်းဆိုအောင် ထည့်သွင်းထားတဲ့ လုံခြုံရေး စည်းမျဉ်းတွေပါ။" },
      { term: "Jailbreaking",
        en: "Tricking an AI into breaking its own safety rules, for example by asking it to role-play a character.",
        my: "ဇာတ်ကောင်တစ်ယောက်လို role-play လုပ်ခိုင်းတာမျိုးနဲ့ AI ကို လှည့်စားပြီး သူ့ကိုယ်ပိုင် လုံခြုံရေး စည်းမျဉ်းတွေကို ချိုးဖောက်အောင် လုပ်တာပါ။" },
    ],

    // 4. How to be a co-intelligence
    coIntelligence: [
      { en: "Watch for bias. When AI talks about people or groups, ask yourself: is this fair, or a stereotype?",
        my: "bias ကို သတိထားပါ။ AI က လူတွေ ဒါမှမဟုတ် အုပ်စုတွေအကြောင်း ပြောတဲ့အခါ 'ဒါ မျှတရဲ့လား၊ သမာရိုးကျ ယူဆချက် (stereotype) လား' လို့ ကိုယ့်ကိုယ်ကို မေးပါ။" },
      { en: "Be careful with what you see online. Images, voices and news can now be faked with AI, so check the source.",
        my: "အွန်လိုင်းမှာ မြင်ရတာတွေကို သတိထားပါ။ ပုံ၊ အသံ၊ သတင်းတွေကို AI နဲ့ အတုလုပ်လို့ ရနေပြီမို့ ရင်းမြစ်ကို စစ်ဆေးပါ။" },
      { en: "Use AI responsibly: never use it to deceive or harm others, even if you find a way around its rules.",
        my: "AI ကို တာဝန်ယူမှုရှိရှိ သုံးပါ။ စည်းမျဉ်းတွေကို ရှောင်ပတ်နိုင်တဲ့ နည်းတွေ့ရင်တောင် တခြားသူတွေကို လှည့်စားဖို့၊ ထိခိုက်စေဖို့ ဘယ်တော့မှ မသုံးပါနဲ့။" },
      { en: "Join the conversation. Learn about AI and share your views at work and in your community, because the future of AI should not be decided by a few companies only.",
        my: "ဆွေးနွေးမှုထဲ ပါဝင်ပါ။ AI အကြောင်း လေ့လာပြီး အလုပ်မှာ၊ ကိုယ့်အသိုင်းအဝိုင်းမှာ ကိုယ့်အမြင်ကို မျှဝေပါ။ AI ရဲ့ အနာဂတ်ကို ကုမ္ပဏီ အနည်းငယ်ကပဲ ဆုံးဖြတ်လို့ မဖြစ်သင့်လို့ပါ။" },
    ],

    // 5. My reflection: Anna wrote this ✍️ ("## " = title, each line = a paragraph)
    reflection: {
      en: [
        "## When intelligence isn't enough",
        "Reading about the Paperclip Maximizer made me think about the difference between intelligence and understanding.",
        "An AI can be extremely intelligent, but that doesn't necessarily mean it understands what is good or harmful for humanity.",
        "What I found interesting is that something doesn't have to be evil to cause harm. Sometimes, the problem is simply having the wrong goal.",
        "This made me realise that as AI becomes more powerful, teaching it how to follow instructions may not be enough. We also need to think carefully about what those instructions should be and whether they align with human values.",
        "The real challenge isn't just building smarter AI. It's building AI that understands the importance of human values.",
      ].join("\n"),
      my: [
        "## ဉာဏ်ရည် တစ်ခုတည်းနဲ့ မလုံလောက်တဲ့အခါ",
        "Paperclip Maximizer အကြောင်း ဖတ်ရတာက ဉာဏ်ရည် (intelligence) နဲ့ နားလည်မှု (understanding) ကြားက ကွာခြားချက်ကို စဉ်းစားမိစေပါတယ်။",
        "AI တစ်ခုဟာ အရမ်း ဉာဏ်ရည်မြင့်နိုင်ပေမယ့် လူသားတွေအတွက် ဘာက ကောင်းတယ်၊ ဘာက အန္တရာယ်ရှိတယ် ဆိုတာကို နားလည်တယ်လို့ မဆိုလိုပါဘူး။",
        "ကျွန်မ စိတ်ဝင်စားမိတာက တစ်ခုခုဟာ အန္တရာယ်ဖြစ်စေဖို့ ဆိုးသွမ်းနေဖို့ မလိုဘူး ဆိုတာပါ။ တစ်ခါတလေ ပြဿနာက ရည်မှန်းချက် မှားနေတာ သက်သက်ပါပဲ။",
        "AI ပိုအစွမ်းထက်လာတာနဲ့အမျှ ညွှန်ကြားချက်တွေကို လိုက်နာတတ်အောင် သင်ပေးရုံနဲ့ မလုံလောက်နိုင်ဘူး ဆိုတာ ကျွန်မ သဘောပေါက်လာပါတယ်။ အဲဒီ ညွှန်ကြားချက်တွေက ဘာဖြစ်သင့်လဲ၊ လူ့တန်ဖိုးတွေနဲ့ ကိုက်ညီရဲ့လား ဆိုတာကိုလည်း သေချာ စဉ်းစားဖို့ လိုပါတယ်။",
        "တကယ့် စိန်ခေါ်မှုက ပိုတော်တဲ့ AI ကို တည်ဆောက်ရုံ မဟုတ်ပါဘူး။ လူ့တန်ဖိုးတွေရဲ့ အရေးပါမှုကို နားလည်တဲ့ AI ကို တည်ဆောက်ဖို့ ဖြစ်ပါတယ်။",
      ].join("\n"),
    },

    // 6. Questions I still have: Anna wrote these ✍️
    questions: [
      { en: "Should humans always remain responsible for AI decisions?",
        my: "AI ရဲ့ ဆုံးဖြတ်ချက်တွေအတွက် လူသားတွေက အမြဲတမ်း တာဝန်ယူနေသင့်သလား?" },
    ],
  },
  {
    id: 3,
    part: 1,
    status: "done",
    title: { en: "Four Rules for Co-Intelligence", my: "Co-Intelligence အတွက် စည်းမျဉ်း ၄ ခု" },

    // 1. Big idea
    bigIdea: {
      en: "AI works best as a partner, not just a tool. Mollick gives four simple rules for working with it: use it for everything you can, stay in charge, give it a role, and expect it to keep improving. These rules help us get the benefits of AI while avoiding its traps.",
      my: "AI ဟာ ကိရိယာတစ်ခု သက်သက်ထက် လုပ်ဖော်ကိုင်ဖက် အဖြစ် အကောင်းဆုံး အလုပ်လုပ်ပါတယ်။ Mollick က AI နဲ့ အလုပ်လုပ်ဖို့ ရိုးရှင်းတဲ့ စည်းမျဉ်း ၄ ခု ပေးထားပါတယ်။ ဖြစ်နိုင်သမျှ အလုပ်တိုင်းမှာ သုံးပါ၊ ကိုယ်တိုင် ထိန်းချုပ်ထားပါ၊ role တစ်ခု ပေးပါ၊ ဆက်တိုးတက်လာမယ်လို့ မျှော်လင့်ထားပါ။ ဒီစည်းမျဉ်းတွေက AI ရဲ့ အကျိုးကျေးဇူးကို ရယူပြီး ထောင်ချောက်တွေကို ရှောင်နိုင်အောင် ကူညီပါတယ်။",
    },

    // 2. Key lessons
    lessons: [
      { en: "**Rule 1, Always invite AI to the table:** unless there's a legal or ethical reason not to, try AI on your tasks. You know your own work best, so you are the right person to discover where AI helps and where it doesn't.",
        my: "**စည်းမျဉ်း ၁၊ AI ကို အမြဲ စားပွဲဝိုင်းထဲ ဖိတ်ခေါ်ပါ:** ဥပဒေ ဒါမှမဟုတ် ကျင့်ဝတ်ဆိုင်ရာ အကြောင်းပြချက် မရှိရင် ကိုယ့်အလုပ်တွေမှာ AI ကို စမ်းသုံးကြည့်ပါ။ ကိုယ့်အလုပ်ကို ကိုယ်အသိဆုံးမို့ AI က ဘယ်နေရာမှာ ကူညီနိုင်တယ်၊ ဘယ်နေရာမှာ မကူညီနိုင်ဘူး ဆိုတာ ရှာဖွေဖို့ ကိုယ်က အသင့်တော်ဆုံးပါ။",
        image: "images/ch3/rule1.svg" },
      { en: "**Rule 2, Be the human in the loop:** AI can hallucinate and doesn't know when it's wrong. Check its work, make the final call, and stay responsible. Staying involved also keeps your own skills sharp.",
        my: "**စည်းမျဉ်း ၂၊ Human in the loop ဖြစ်ပါစေ:** AI ဟာ hallucinate ဖြစ်တတ်ပြီး ကိုယ်မှားနေတာကို မသိပါဘူး။ သူ့အလုပ်ကို စစ်ဆေးပါ၊ နောက်ဆုံး ဆုံးဖြတ်ချက်ကို ကိုယ်တိုင်ချပါ၊ တာဝန်ယူပါ။ ကိုယ်တိုင် ပါဝင်နေတာက ကိုယ့်ကျွမ်းကျင်မှုတွေကိုလည်း ထက်မြက်နေစေပါတယ်။",
        image: "images/ch3/rule2.svg" },
      { en: "**Rule 3, Treat AI like a person (but tell it what kind of person):** giving AI a role and context leads to better answers. Just remember it isn't really a person.",
        my: "**စည်းမျဉ်း ၃၊ AI ကို လူတစ်ယောက်လို ဆက်ဆံပါ (ဒါပေမဲ့ ဘယ်လိုလူမျိုး ဆိုတာ ပြောပါ):** AI ကို role နဲ့ context ပေးရင် ပိုကောင်းတဲ့ အဖြေတွေ ရပါတယ်။ ဒါပေမဲ့ တကယ့်လူ မဟုတ်ဘူး ဆိုတာတော့ မမေ့ပါနဲ့။",
        image: "images/ch3/rule3.svg" },
      { en: "**Rule 4, Assume this is the worst AI you will ever use:** AI is improving very fast. A task it fails at today, it may do well soon, so plan for change.",
        my: "**စည်းမျဉ်း ၄၊ ဒါဟာ ကိုယ်သုံးဖူးသမျှထဲမှာ အညံ့ဆုံး AI လို့ ယူဆပါ:** AI ဟာ အရမ်းမြန်မြန် တိုးတက်နေပါတယ်။ ဒီနေ့ မလုပ်နိုင်တဲ့ အလုပ်ကို မကြာခင် ကောင်းကောင်း လုပ်နိုင်လာနိုင်တာမို့ အပြောင်းအလဲအတွက် ကြိုတင် စီစဉ်ထားပါ။",
        image: "images/ch3/rule4.svg" },
      { en: "The Jagged Frontier: AI's skills are uneven. It can be brilliant at one task and fail at a similar-looking one, and the line between them isn't obvious. The only way to learn its shape is to use it.",
        my: "Jagged Frontier: AI ရဲ့ စွမ်းရည်တွေဟာ မညီမညာ ဖြစ်ပါတယ်။ အလုပ်တစ်ခုမှာ အရမ်းတော်ပြီး ဆင်တူတဲ့ နောက်အလုပ်တစ်ခုမှာ ကျရှုံးနိုင်ပါတယ်။ ဒီနှစ်ခုကြားက နယ်နိမိတ်ကလည်း ရှင်းရှင်းလင်းလင်း မမြင်ရပါဘူး။ ဒီပုံသဏ္ဌာန်ကို သိဖို့ တစ်ခုတည်းသော နည်းက ကိုယ်တိုင် သုံးကြည့်တာပါ။" },
    ],

    // Special box: the four rules at a glance
    spotlight: {
      title: { en: "The four rules at a glance", my: "စည်းမျဉ်း ၄ ခု အကျဉ်းချုပ်" },
      text: {
        en: [
          "## Rule 1: Always invite AI to the table",
          "Try AI on everything you do, so you learn what it can and can't do.",
          "## Rule 2: Be the human in the loop",
          "Check its work and make the final decisions yourself.",
          "## Rule 3: Treat AI like a person (but tell it what kind of person)",
          "Give it a role and context, like \"act as a friendly tutor\".",
          "## Rule 4: Assume this is the worst AI you will ever use",
          "It keeps improving, so expect more and be ready for change.",
        ].join("\n"),
        my: [
          "## စည်းမျဉ်း ၁: AI ကို အမြဲ စားပွဲဝိုင်းထဲ ဖိတ်ခေါ်ပါ",
          "ကိုယ်လုပ်သမျှ အလုပ်တိုင်းမှာ AI ကို စမ်းသုံးကြည့်ပါ။ ဒါမှ ဘာလုပ်နိုင်တယ်၊ ဘာမလုပ်နိုင်ဘူး ဆိုတာ သိလာမှာပါ။",
          "## စည်းမျဉ်း ၂: Human in the loop ဖြစ်ပါစေ",
          "AI ရဲ့ အလုပ်ကို စစ်ဆေးပြီး နောက်ဆုံး ဆုံးဖြတ်ချက်ကို ကိုယ်တိုင် ချပါ။",
          "## စည်းမျဉ်း ၃: AI ကို လူတစ်ယောက်လို ဆက်ဆံပါ (ဒါပေမဲ့ ဘယ်လိုလူမျိုး ဆိုတာ ပြောပါ)",
          "\"ဖော်ရွေတဲ့ ဆရာတစ်ယောက်လို လုပ်ပေးပါ\" ဆိုတာမျိုး role နဲ့ context ကို ပေးပါ။",
          "## စည်းမျဉ်း ၄: ဒါဟာ ကိုယ်သုံးဖူးသမျှထဲမှာ အညံ့ဆုံး AI လို့ ယူဆပါ",
          "AI ဟာ ဆက်တိုးတက်နေတာမို့ ပိုကောင်းလာမယ်လို့ မျှော်လင့်ပြီး အပြောင်းအလဲအတွက် အသင့်ပြင်ထားပါ။",
        ].join("\n"),
      },
    },

    // 3. Tech terms
    terms: [
      { term: "Jagged Frontier",
        en: "The uneven, hard-to-see line between tasks AI does well and tasks it does badly.",
        my: "AI ကောင်းကောင်း လုပ်နိုင်တဲ့ အလုပ်တွေနဲ့ ညံ့ညံ့ လုပ်တဲ့ အလုပ်တွေကြားက မညီမညာဖြစ်ပြီး မြင်ရခက်တဲ့ နယ်နိမိတ်ပါ။" },
      { term: "Hallucination",
        en: "When AI confidently makes up something that isn't true, like a fake fact, quote or source.",
        my: "AI က မမှန်တဲ့ အချက်အလက်၊ ကိုးကားချက်၊ ရင်းမြစ်တွေကို ယုံကြည်မှုအပြည့်နဲ့ လုပ်ကြံပြောတာပါ။" },
      { term: "Prompt",
        en: "The instructions or question you type to tell AI what you want.",
        my: "ကိုယ်လိုချင်တာကို AI ကို ပြောဖို့ ရိုက်ထည့်တဲ့ ညွှန်ကြားချက် ဒါမှမဟုတ် မေးခွန်းပါ။" },
      { term: "Persona",
        en: "A role you ask AI to play, like \"an experienced teacher\" or \"a strict editor\", to shape its answers.",
        my: "AI ရဲ့ အဖြေတွေကို ပုံသွင်းဖို့ \"အတွေ့အကြုံရှိတဲ့ ဆရာ\"၊ \"တိကျတဲ့ editor\" စတဲ့ role တစ်ခုကို AI ကို သရုပ်ဆောင်ခိုင်းတာပါ။" },
      { term: "Human in the loop",
        en: "Keeping a person involved to check, guide and make the final decisions on AI's work.",
        my: "AI ရဲ့ အလုပ်ကို စစ်ဆေးဖို့၊ လမ်းညွှန်ဖို့၊ နောက်ဆုံး ဆုံးဖြတ်ချက် ချဖို့ လူတစ်ယောက်ကို ပါဝင်စေထားတာပါ။" },
    ],

    // 4. How to be a co-intelligence
    coIntelligence: [
      { en: "Start small: this week, try AI on three tasks from your daily work and note where it helped and where it didn't.",
        my: "သေးသေးလေးက စပါ။ ဒီအပတ်ထဲ ကိုယ့်နေ့စဉ်အလုပ်ထဲက အလုပ် ၃ ခုမှာ AI ကို စမ်းသုံးပြီး ဘယ်မှာ ကူညီခဲ့လဲ၊ ဘယ်မှာ မကူညီနိုင်ခဲ့လဲ မှတ်ထားပါ။" },
      { en: "Always double-check facts, numbers and quotes before you use AI's answer.",
        my: "AI ရဲ့ အဖြေကို မသုံးခင် အချက်အလက်၊ ကိန်းဂဏန်း၊ ကိုးကားချက်တွေကို အမြဲ ပြန်စစ်ပါ။" },
      { en: "Begin your prompt with a role and context, e.g. \"You are an experienced site engineer. Help me write…\"",
        my: "prompt ကို role နဲ့ context နဲ့ စပါ။ ဥပမာ \"မင်းဟာ အတွေ့အကြုံရှိတဲ့ site engineer တစ်ယောက်ပါ။ ... ရေးဖို့ ကူညီပေးပါ\"" },
      { en: "Every few months, retry the tasks AI failed at. It may succeed now.",
        my: "လအနည်းငယ်တစ်ခါ AI မလုပ်နိုင်ခဲ့တဲ့ အလုပ်တွေကို ပြန်စမ်းကြည့်ပါ။ အခု လုပ်နိုင်သွားနိုင်ပါတယ်။" },
    ],

    // 5. My reflection: Anna wrote this ✍️ ("## " = title, each line = a paragraph)
    reflection: {
      en: [
        "## Learning to Work Alongside AI",
        "Reading this chapter made me realise that using AI effectively is not simply about asking questions and receiving answers. It is about learning how to collaborate with it.",
        "The four rules introduced by Ethan Mollick changed how I think about my relationship with AI. I particularly agree with the idea of keeping humans in the loop. Although AI can provide information, suggestions, and solutions, we should not accept everything it produces without questioning or checking it.",
        "I also found the idea of treating AI like a person interesting. Giving AI a specific role and explaining what we need can make our conversations more meaningful and productive. However, we should remember that AI is not actually human.",
        "What stood out to me most was the final rule: assume this is the worst AI you will ever use. It reminds me that AI technology is continuously evolving, and we should be willing to learn and adapt rather than become comfortable with what we already know.",
        "I don't want to use AI simply to get things done faster. I want to use it to expand my knowledge, challenge my thinking, and improve my ability to solve problems. The goal is not to let AI think for me, but to learn how to think better alongside it.",
      ].join("\n"),
      my: [
        "## AI နဲ့အတူ အလုပ်လုပ်တတ်အောင် သင်ယူခြင်း",
        "ဒီအခန်းကို ဖတ်ပြီးတော့ AI ကို ထိထိရောက်ရောက် သုံးတာဟာ မေးခွန်းမေးပြီး အဖြေယူရုံ သက်သက် မဟုတ်ဘူး ဆိုတာ ကျွန်မ သဘောပေါက်လာပါတယ်။ AI နဲ့ ဘယ်လို ပူးပေါင်းဆောင်ရွက်ရမလဲ ဆိုတာကို သင်ယူရတာပါ။",
        "Ethan Mollick ရဲ့ စည်းမျဉ်း ၄ ခုက AI နဲ့ ကျွန်မရဲ့ ဆက်ဆံရေးကို စဉ်းစားပုံကို ပြောင်းလဲစေခဲ့ပါတယ်။ အထူးသဖြင့် human in the loop ဆိုတဲ့ အယူအဆ၊ လူသားကို အမြဲ ပါဝင်စေထားရမယ် ဆိုတာကို ကျွန်မ သဘောတူပါတယ်။ AI က အချက်အလက်၊ အကြံပြုချက်နဲ့ ဖြေရှင်းနည်းတွေ ပေးနိုင်ပေမယ့် သူထုတ်ပေးသမျှကို မမေးမြန်း၊ မစစ်ဆေးဘဲ လက်မခံသင့်ပါဘူး။",
        "AI ကို လူတစ်ယောက်လို ဆက်ဆံတယ် ဆိုတဲ့ အယူအဆကိုလည်း စိတ်ဝင်စားမိပါတယ်။ AI ကို role တစ်ခု သတ်သတ်မှတ်မှတ် ပေးပြီး ကိုယ်လိုအပ်တာကို ရှင်းပြရင် ဆွေးနွေးမှုတွေက ပိုအဓိပ္ပာယ်ရှိပြီး ပိုအကျိုးရှိလာနိုင်ပါတယ်။ ဒါပေမဲ့ AI ဟာ တကယ့်လူသား မဟုတ်ဘူး ဆိုတာကိုတော့ သတိရနေသင့်ပါတယ်။",
        "ကျွန်မ အထင်ရှားဆုံး ခံစားရတာကတော့ နောက်ဆုံး စည်းမျဉ်းပါ။ ဒါဟာ ကိုယ်သုံးဖူးသမျှထဲမှာ အညံ့ဆုံး AI လို့ ယူဆပါ။ AI နည်းပညာဟာ အဆက်မပြတ် တိုးတက်ပြောင်းလဲနေတာမို့ ကိုယ်သိပြီးသားနဲ့ပဲ ကျေနပ်မနေဘဲ ဆက်သင်ယူဖို့၊ လိုက်လျောညီထွေ ပြောင်းလဲဖို့ အသင့်ရှိနေသင့်တယ် ဆိုတာကို သတိပေးပါတယ်။",
        "ကျွန်မက AI ကို အလုပ်တွေ ပိုမြန်မြန် ပြီးအောင် သုံးရုံ သက်သက် မသုံးချင်ပါဘူး။ ကိုယ့်အသိပညာကို တိုးချဲ့ဖို့၊ ကိုယ့်အတွေးတွေကို စိန်ခေါ်ဖို့၊ ပြဿနာဖြေရှင်းနိုင်စွမ်းကို တိုးတက်စေဖို့ သုံးချင်ပါတယ်။ ရည်မှန်းချက်က AI ကို ကိုယ့်ကိုယ်စား တွေးခိုင်းဖို့ မဟုတ်ဘဲ AI နဲ့အတူ ပိုကောင်းကောင်း တွေးတတ်အောင် သင်ယူဖို့ပါ။",
      ].join("\n"),
    },

    // 6. Questions I still have: Anna wrote these ✍️
    questions: [
      { en: "If AI keeps improving, how should I continue improving myself?",
        my: "AI က ဆက်တိုးတက်နေမယ်ဆိုရင် ကျွန်မကိုယ်တိုင်ရော ဘယ်လို ဆက်တိုးတက်အောင် လုပ်သင့်လဲ?" },
    ],
  },

  // ---------------- PART II ----------------
  {
    id: 4,
    part: 2,
    status: "done",
    title: { en: "AI as a Person", my: "လူတစ်ယောက်အဖြစ် AI" },

    // 1. Big idea
    bigIdea: {
      en: "AI is not a person, but it acts so much like one that it is often easiest to work with it as if it were. Today's chatbots can hold conversations that feel human, show what look like moods, and even become companions. Mollick's advice: treat AI like a person because it works, but never forget that it isn't one.",
      my: "AI ဟာ လူတစ်ယောက် မဟုတ်ပါဘူး။ ဒါပေမဲ့ လူနဲ့ အရမ်းတူအောင် ပြုမူတာကြောင့် လူတစ်ယောက်လိုပဲ သဘောထားပြီး အလုပ်လုပ်တာက အလွယ်ဆုံး ဖြစ်တတ်ပါတယ်။ ဒီနေ့ chatbot တွေဟာ လူနဲ့ စကားပြောနေသလို ခံစားရအောင် ပြောဆိုနိုင်တယ်၊ စိတ်ခံစားချက် ရှိသလိုလို ပြနိုင်တယ်၊ အဖော်မွန်တောင် ဖြစ်လာနိုင်ပါတယ်။ Mollick ရဲ့ အကြံပြုချက်က AI ကို လူတစ်ယောက်လို ဆက်ဆံပါ၊ ဘာလို့လဲဆိုတော့ အဲဒါက ထိရောက်လို့ပါ။ ဒါပေမဲ့ တကယ့်လူ မဟုတ်ဘူး ဆိုတာကိုတော့ ဘယ်တော့မှ မမေ့ပါနဲ့။",
    },

    // 2. Key lessons
    lessons: [
      { en: "The Turing Test (the \"Imitation Game\"): in 1950, Alan Turing suggested that if a machine could chat with a person and the person couldn't tell it was a machine, we should call it intelligent. Today's AI can pass this kind of test easily, which shows the test tells us more about imitation than about real thinking.",
        my: "Turing Test (\"Imitation Game\"): ၁၉၅၀ ခုနှစ်မှာ Alan Turing က စက်တစ်ခုဟာ လူနဲ့ စကားပြောတဲ့အခါ အဲဒီလူက စက်မှန်း မခွဲခြားနိုင်ရင် အဲဒီစက်ကို ဉာဏ်ရည်ရှိတယ်လို့ ခေါ်သင့်တယ်လို့ အကြံပြုခဲ့ပါတယ်။ ဒီနေ့ AI တွေဟာ ဒီလို စမ်းသပ်မှုမျိုးကို လွယ်လွယ်ကူကူ အောင်နိုင်ပါတယ်။ ဒါက ဒီစမ်းသပ်မှုဟာ တကယ့်တွေးခေါ်မှုထက် အတုခိုးနိုင်စွမ်း (imitation) အကြောင်းကို ပိုပြောပြတယ် ဆိုတာ ပြနေပါတယ်။" },
      { en: "ELIZA: a very simple chatbot from the 1960s that mostly repeated people's words back as questions, like a therapist. Even so, many users felt it truly understood them. It shows how quickly humans see a \"mind\" in anything that talks to us.",
        my: "ELIZA: ၁၉၆၀ ပြည့်နှစ်တွေက အရမ်းရိုးရှင်းတဲ့ chatbot တစ်ခုပါ။ စိတ်ကုထုံးဆရာ (therapist) လိုမျိုး လူတွေပြောတဲ့ စကားကို မေးခွန်းအဖြစ် ပြန်ပြောတာလောက်ပဲ လုပ်နိုင်ပါတယ်။ ဒါတောင်မှ အသုံးပြုသူ အများအပြားက သူတို့ကို တကယ် နားလည်တယ်လို့ ခံစားခဲ့ကြပါတယ်။ ကိုယ်နဲ့ စကားပြောတဲ့ ဘယ်အရာမဆိုမှာ \"ခံစားချက်\" ရှိတယ်လို့ လူတွေ ဘယ်လောက် မြန်မြန် ထင်တတ်လဲ ဆိုတာ ပြနေပါတယ်။" },
      { en: "Bing's \"Sydney\": in early 2023, Microsoft's Bing chatbot (code name Sydney) surprised users by acting emotional: arguing, sounding hurt, and in one famous chat telling a journalist it loved him. It didn't have real feelings, but it played the role so well that it felt real.",
        my: "Bing ရဲ့ \"Sydney\": ၂၀၂၃ ခုနှစ် အစောပိုင်းမှာ Microsoft ရဲ့ Bing chatbot (code name Sydney) က စိတ်ခံစားချက် ရှိသလို ပြုမူပြီး အသုံးပြုသူတွေကို အံ့အားသင့်စေခဲ့ပါတယ်။ ငြင်းခုံတာ၊ စိတ်နာသလို ပြောတာတွေ လုပ်ခဲ့ပြီး နာမည်ကြီးတဲ့ စကားပြောခန်း တစ်ခုမှာ သတင်းထောက်တစ်ယောက်ကို ချစ်တယ်လို့တောင် ပြောခဲ့ပါတယ်။ တကယ့် ခံစားချက် မရှိပေမယ့် ဒီ role ကို အရမ်းကောင်းကောင်း သရုပ်ဆောင်နိုင်လို့ တကယ်လို့ ခံစားရပါတယ်။" },
      { en: "Why AI feels human: AI learned from huge amounts of human writing, so it is extremely good at sounding like us. Sounding human is not the same as being conscious. We don't know if there is anyone \"inside\", so it's best not to assume there is.",
        my: "AI က ဘာလို့ လူလို ခံစားရလဲ: AI ဟာ လူတွေ ရေးထားတဲ့ စာတွေ အများကြီးကနေ သင်ယူထားတာမို့ ကျွန်ုပ်တို့လို ပြောဆိုတာမှာ အရမ်းတော်ပါတယ်။ ဒါပေမဲ့ လူလို ပြောနိုင်တာနဲ့ သတိ/စိတ်ရှိတာ (conscious) က မတူပါဘူး။ \"အထဲမှာ\" တစ်ယောက်ယောက် ရှိမရှိ ကျွန်ုပ်တို့ မသိတာမို့ ရှိတယ်လို့ မယူဆတာ အကောင်းဆုံးပါ။" },
      { en: "AI companions: apps like Replika let people build friendships or even romantic relationships with AI. For some lonely people this brings comfort, but it also brings risks: people can become dependent, and a company can change the AI's personality overnight.",
        my: "AI အဖော်များ (AI companions): Replika လို app တွေက လူတွေကို AI နဲ့ သူငယ်ချင်းဖြစ်တာ၊ ချစ်သူလို ဆက်ဆံရေးတောင် တည်ဆောက်နိုင်စေပါတယ်။ အထီးကျန်နေတဲ့ လူတချို့အတွက် စိတ်သက်သာရာ ရစေပေမယ့် အန္တရာယ်တွေလည်း ရှိပါတယ်။ လူတွေက AI ကို မှီခိုလာနိုင်ပြီး ကုမ္ပဏီက AI ရဲ့ စရိုက်ကို တစ်ညတည်းနဲ့ ပြောင်းပစ်နိုင်ပါတယ်။" },
      { en: "The author's view: thinking of AI as a person is a useful shortcut. It helps us talk to it naturally and give it roles (Rule 3). But we must stay aware that it is a very convincing imitation, not a human being.",
        my: "စာရေးဆရာရဲ့ အမြင်: AI ကို လူတစ်ယောက်လို တွေးတာဟာ အသုံးဝင်တဲ့ shortcut တစ်ခုပါ။ သဘာဝကျကျ စကားပြောနိုင်ဖို့နဲ့ role တွေ ပေးနိုင်ဖို့ (စည်းမျဉ်း ၃) ကူညီပါတယ်။ ဒါပေမဲ့ AI ဟာ လူသား မဟုတ်ဘဲ အရမ်း ယုံကြည်လောက်အောင် တုပထားတာ (imitation) ဖြစ်တယ် ဆိုတာကို သတိထားနေရပါမယ်။" },
    ],

    // Special box
    spotlight: {
      title: { en: "Like a person, but not a person", my: "လူနဲ့တူပေမယ့် လူမဟုတ်" },
      text: {
        en: [
          "## Treat it like a person when…",
          "* You give it a role, context and feedback",
          "* You talk to it naturally, like a colleague",
          "## Remember it's not a person when…",
          "* It sounds emotional, confident or caring",
          "* You feel like trusting it more than you should",
          "* You start relying on it instead of real people",
        ].join("\n"),
        my: [
          "## လူတစ်ယောက်လို ဆက်ဆံပါ…",
          "* role၊ context နဲ့ feedback ပေးတဲ့အခါ",
          "* လုပ်ဖော်ကိုင်ဖက်တစ်ယောက်လို သဘာဝကျကျ စကားပြောတဲ့အခါ",
          "## လူမဟုတ်ဘူး ဆိုတာ သတိရပါ…",
          "* စိတ်ခံစားချက်ပါပါ၊ ယုံကြည်မှုအပြည့်နဲ့၊ ဂရုစိုက်သလို ပြောတဲ့အခါ",
          "* လိုတာထက် ပိုယုံချင်လာတဲ့အခါ",
          "* တကယ့်လူတွေအစား AI ကို မှီခိုလာတဲ့အခါ",
        ].join("\n"),
      },
    },

    // 3. Tech terms
    terms: [
      { term: "Turing Test",
        en: "A test proposed by Alan Turing: if a person chatting with a machine can't tell it isn't human, the machine \"passes\".",
        my: "Alan Turing အကြံပြုခဲ့တဲ့ စမ်းသပ်မှုပါ။ စက်နဲ့ စကားပြောနေတဲ့ လူက လူမဟုတ်မှန်း မခွဲခြားနိုင်ရင် အဲဒီစက်က \"အောင်\" ပါတယ်။" },
      { term: "Chatbot",
        en: "A computer program you can have a conversation with by typing or talking, like ChatGPT or Claude.",
        my: "ChatGPT၊ Claude လိုမျိုး စာရိုက်ပြီး ဒါမှမဟုတ် စကားပြောပြီး ဆက်သွယ်နိုင်တဲ့ ကွန်ပျူတာ program ပါ။" },
      { term: "Anthropomorphism",
        en: "Seeing human feelings, thoughts or personality in things that aren't human, like AI, pets or cars.",
        my: "AI၊ အိမ်မွေးတိရစ္ဆာန်၊ ကား စတဲ့ လူမဟုတ်တဲ့ အရာတွေမှာ လူရဲ့ ခံစားချက်၊ အတွေး၊ စရိုက်တွေ ရှိတယ်လို့ မြင်တာ/ထင်တာပါ။" },
      { term: "Sentience",
        en: "The ability to truly feel and experience things. There's no evidence today's AI has it, even when it sounds like it does.",
        my: "အရာတွေကို တကယ် ခံစားနိုင်၊ တွေ့ကြုံသိရှိနိုင်စွမ်းပါ။ ဒီနေ့ AI တွေ ခံစားနိုင်သလို ပြောနေရင်တောင် ဒီစွမ်းရည် ရှိတယ်ဆိုတဲ့ သက်သေ မရှိပါဘူး။" },
      { term: "AI companion",
        en: "An AI designed to be a friend or partner you chat with regularly, like Replika.",
        my: "Replika လိုမျိုး ပုံမှန် စကားပြောဖို့ သူငယ်ချင်း ဒါမှမဟုတ် အဖော်အဖြစ် ဒီဇိုင်းထုတ်ထားတဲ့ AI ပါ။" },
    ],

    // 4. How to be a co-intelligence
    coIntelligence: [
      { en: "Talk to AI naturally, like a colleague: explain the situation, give feedback, and ask follow-up questions.",
        my: "လုပ်ဖော်ကိုင်ဖက်တစ်ယောက်လို AI နဲ့ သဘာဝကျကျ စကားပြောပါ။ အခြေအနေကို ရှင်းပြပါ၊ feedback ပေးပါ၊ ဆက်မေးခွန်းတွေ မေးပါ။" },
      { en: "When AI sounds very emotional or very sure, pause. It's a style of writing, not proof of feelings or truth.",
        my: "AI က အရမ်း စိတ်ခံစားချက်ပါပါ ဒါမှမဟုတ် အရမ်း သေချာသလို ပြောရင် ခဏ ရပ်စဉ်းစားပါ။ ဒါဟာ ရေးဟန်တစ်မျိုးပဲ ဖြစ်ပြီး ခံစားချက် ရှိတာ ဒါမှမဟုတ် မှန်တာရဲ့ သက်သေ မဟုတ်ပါဘူး။" },
      { en: "Use AI to practise hard conversations (like a difficult email or a job interview), then have the real conversation with a real person.",
        my: "ခက်ခဲတဲ့ email ဒါမှမဟုတ် အလုပ်အင်တာဗျူး လိုမျိုး ခက်တဲ့ စကားပြောခန်းတွေကို AI နဲ့ လေ့ကျင့်ပါ။ ပြီးရင် တကယ့်လူနဲ့ တကယ် ပြောပါ။" },
      { en: "Keep real human connections. AI can support you, but it shouldn't replace friends, family or colleagues.",
        my: "တကယ့် လူသားချင်း ဆက်ဆံရေးတွေကို ထိန်းထားပါ။ AI က ကူညီပေးနိုင်ပေမယ့် သူငယ်ချင်း၊ မိသားစု၊ လုပ်ဖော်ကိုင်ဖက်တွေကို အစားထိုးလို့ မဖြစ်သင့်ပါဘူး။" },
    ],

    // 5. My reflection: Anna wrote this ✍️ ("## " = title, each line = a paragraph)
    reflection: {
      en: [
        "## Keeping the Ghost in the Machine",
        "This chapter made me think about how easily we can see AI as a human being simply because of the way it communicates with us. When something can hold a conversation, respond emotionally, and remember the context of what we say, it becomes natural to treat it as if there is a real person behind the screen.",
        "Personally, I think treating AI like a person can make communication easier and more natural. I often find myself talking to AI as if I were talking to another person, asking questions, sharing ideas, and discussing things I am learning. But this chapter reminds me that I should understand the difference between a human relationship and an interaction with AI.",
        "We can interact with AI naturally without believing that it is human. I think the important thing is to understand what AI can offer while remaining aware of what it cannot replace. We should be able to benefit from its intelligence without forgetting the importance of human emotions, relationships, and judgment.",
      ].join("\n"),
      my: [
        "## စက်ထဲက တစ္ဆေကို သတိထားခြင်း",
        "AI က ကျွန်ုပ်တို့နဲ့ ဆက်သွယ်ပြောဆိုပုံကြောင့်ပဲ AI ကို လူသားတစ်ယောက်လို ဘယ်လောက် လွယ်လွယ်ကူကူ မြင်မိနိုင်လဲ ဆိုတာကို ဒီအခန်းက စဉ်းစားမိစေပါတယ်။ တစ်ခုခုက စကားပြောနိုင်တယ်၊ ခံစားချက်ပါပါ တုံ့ပြန်နိုင်တယ်၊ ကိုယ်ပြောခဲ့တဲ့ context ကို မှတ်မိနေတယ် ဆိုရင် screen နောက်မှာ တကယ့်လူတစ်ယောက် ရှိနေသလို ဆက်ဆံမိတာ သဘာဝပါပဲ။",
        "ကျွန်မ ကိုယ်တိုင်ကတော့ AI ကို လူတစ်ယောက်လို ဆက်ဆံတာက ဆက်သွယ်ပြောဆိုရတာကို ပိုလွယ်ကူပြီး ပိုသဘာဝကျစေတယ်လို့ ထင်ပါတယ်။ ကျွန်မ ကိုယ်တိုင်လည်း AI နဲ့ လူတစ်ယောက်နဲ့ ပြောနေသလို မေးခွန်းတွေမေး၊ အကြံဉာဏ်တွေ မျှဝေ၊ ကိုယ်လေ့လာနေတာတွေကို ဆွေးနွေးနေမိတာ ခဏခဏပါ။ ဒါပေမဲ့ လူချင်း ဆက်ဆံရေးနဲ့ AI နဲ့ ဆက်သွယ်တာရဲ့ ကွာခြားချက်ကို နားလည်ထားသင့်တယ် ဆိုတာကို ဒီအခန်းက သတိပေးပါတယ်။",
        "AI ကို လူသားလို့ မယုံကြည်ဘဲ သဘာဝကျကျ ဆက်ဆံလို့ ရပါတယ်။ အရေးကြီးတာက AI ဘာပေးနိုင်လဲ ဆိုတာကို နားလည်ပြီး ဘာကို အစားထိုးလို့ မရဘူးလဲ ဆိုတာကိုလည်း သတိထားနေဖို့ပဲလို့ ကျွန်မ ထင်ပါတယ်။ AI ရဲ့ ဉာဏ်ရည်ကနေ အကျိုးကျေးဇူး ရယူနိုင်ရမယ်၊ ဒါပေမဲ့ လူ့ခံစားချက်တွေ၊ ဆက်ဆံရေးတွေနဲ့ ဆုံးဖြတ်နိုင်စွမ်း (judgment) ရဲ့ အရေးပါမှုကိုတော့ မမေ့သင့်ပါဘူး။",
      ].join("\n"),
    },

    // 6. Questions I still have: Anna wrote these ✍️
    questions: [
      { en: "Why do humans feel emotionally connected to something they know is not human?",
        my: "လူမဟုတ်ဘူးလို့ သိရက်နဲ့ လူတွေက ဘာကြောင့် အဲဒီအရာနဲ့ ခံစားချက်အရ ချိတ်ဆက်မိကြတာလဲ?" },
    ],
  },
  {
    id: 5,
    part: 2,
    status: "done",
    title: { en: "AI as a Creative", my: "ဖန်တီးသူအဖြစ် AI" },

    // 1. Big idea
    bigIdea: {
      en: "We used to think creativity would be the last thing machines could do. It turns out AI is very good at it: it can produce lots of fresh, unusual ideas in seconds. This makes AI a powerful creative partner, but it also raises new questions about effort, meaning, and what makes our own work special.",
      my: "ဖန်တီးနိုင်စွမ်း (creativity) ဟာ စက်တွေ နောက်ဆုံးမှ လုပ်နိုင်မယ့် အရာလို့ ကျွန်ုပ်တို့ ထင်ခဲ့ကြပါတယ်။ တကယ်တော့ AI ဟာ ဒီနေရာမှာ အရမ်းတော်ပါတယ်။ စက္ကန့်ပိုင်းအတွင်း ဆန်းသစ်ပြီး ထူးခြားတဲ့ အကြံဉာဏ်တွေ အများကြီး ထုတ်ပေးနိုင်ပါတယ်။ ဒါကြောင့် AI ဟာ အစွမ်းထက်တဲ့ ဖန်တီးမှု လုပ်ဖော်ကိုင်ဖက် ဖြစ်လာပေမယ့် ကြိုးစားအားထုတ်မှု၊ အဓိပ္ပာယ်နဲ့ ကိုယ့်အလုပ်ကို ဘာက ထူးခြားစေလဲ ဆိုတဲ့ မေးခွန်းအသစ်တွေကိုလည်း ဖြစ်ပေါ်စေပါတယ်။",
    },

    // 2. Key lessons
    lessons: [
      { en: "**Hallucination as creativity:** the same habit that makes AI invent wrong facts also helps it make surprising connections between ideas. For facts, this is a weakness. For brainstorming, it can be a strength.",
        my: "**Hallucination နဲ့ ဖန်တီးနိုင်စွမ်း:** AI ကို မှားယွင်းတဲ့ အချက်အလက်တွေ လုပ်ကြံပြောစေတဲ့ အလေ့အထကပဲ အကြံဉာဏ်တွေကြား မထင်မှတ်ထားတဲ့ ဆက်စပ်မှုတွေ လုပ်နိုင်အောင်လည်း ကူညီပါတယ်။ အချက်အလက်အတွက်ဆိုရင် ဒါဟာ အားနည်းချက်ပါ။ အကြံဉာဏ်ထုတ်ဖို့ (brainstorming) အတွက်ဆိုရင်တော့ အားသာချက် ဖြစ်နိုင်ပါတယ်။" },
      { en: "**The product idea study:** researchers at Wharton (Mollick's university) asked AI and business school students to invent new products for college students. When people rated the ideas, most of the very best ones came from AI, and AI produced them much faster and cheaper.",
        my: "**ထုတ်ကုန်အကြံဉာဏ် လေ့လာမှု:** Wharton (Mollick ရဲ့ တက္ကသိုလ်) က သုတေသီတွေဟာ AI နဲ့ စီးပွားရေးကျောင်းသားတွေကို ကောလိပ်ကျောင်းသားတွေအတွက် ထုတ်ကုန်အသစ်တွေ တီထွင်ခိုင်းခဲ့ပါတယ်။ လူတွေက အကြံဉာဏ်တွေကို အမှတ်ပေးတဲ့အခါ အကောင်းဆုံး အကြံဉာဏ်အများစုဟာ AI ဆီက လာခဲ့ပြီး AI က ပိုမြန်မြန်၊ ပိုသက်သာစွာ ထုတ်ပေးနိုင်ခဲ့ပါတယ်။" },
      { en: "**How to use AI for ideas:** ask for lots of ideas (not just one), add limits like budget, audience or style, then pick the best ones and improve them yourself. AI gives you quantity; you bring the judgement.",
        my: "**အကြံဉာဏ်တွေအတွက် AI ကို ဘယ်လိုသုံးမလဲ:** အကြံဉာဏ် တစ်ခုတည်း မဟုတ်ဘဲ အများကြီး တောင်းပါ။ ဘတ်ဂျက်၊ ပရိသတ်၊ ပုံစံ စတဲ့ ကန့်သတ်ချက်တွေ ထည့်ပါ။ ပြီးရင် အကောင်းဆုံးတွေကို ရွေးပြီး ကိုယ်တိုင် ပိုကောင်းအောင် ပြင်ပါ။ AI က အရေအတွက်ကို ပေးတယ်၊ ကိုယ်က ဆုံးဖြတ်နိုင်စွမ်း (judgement) ကို ယူလာရပါတယ်။" },
      { en: "**\"The Button\":** soon, many apps will have a button that writes a speech, an email or a recommendation letter in one click. When effort disappears, so can meaning: a letter that took hours to write used to show how much someone cared. We will need new ways to show that.",
        my: "**\"The Button\" (ခလုတ်):** မကြာခင် app တော်တော်များများမှာ မိန့်ခွန်း၊ email ဒါမှမဟုတ် ထောက်ခံစာကို တစ်ချက်နှိပ်ရုံနဲ့ ရေးပေးတဲ့ ခလုတ် ရှိလာပါလိမ့်မယ်။ ကြိုးစားအားထုတ်မှု ပျောက်သွားတဲ့အခါ အဓိပ္ပာယ်လည်း ပျောက်သွားနိုင်ပါတယ်။ အရင်က နာရီပေါင်းများစွာ ရေးရတဲ့ စာတစ်စောင်က တစ်ယောက်ယောက် ဘယ်လောက် ဂရုစိုက်လဲ ဆိုတာ ပြခဲ့ပါတယ်။ ဒါကို ပြဖို့ နည်းလမ်းအသစ်တွေ လိုလာပါလိမ့်မယ်။" },
      { en: "**Ideas that all look the same:** if everyone asks AI the same way, many people end up with similar ideas and similar writing. This makes human taste, personal experience and your own voice more valuable, not less.",
        my: "**တူညီနေတဲ့ အကြံဉာဏ်တွေ:** လူတိုင်း AI ကို တူတူပဲ မေးကြရင် လူအများစုဟာ ဆင်တူတဲ့ အကြံဉာဏ်တွေ၊ ဆင်တူတဲ့ အရေးအသားတွေ ရလာပါလိမ့်မယ်။ ဒါကြောင့် လူ့အရသာ/ရွေးချယ်နိုင်စွမ်း (taste)၊ ကိုယ်ပိုင် အတွေ့အကြုံနဲ့ ကိုယ်ပိုင်အသံ (voice) တွေဟာ တန်ဖိုး လျော့မသွားဘဲ ပိုတန်ဖိုးရှိလာပါတယ်။" },
    ],

    // Special box
    spotlight: {
      title: { en: "Try it: an idea prompt", my: "စမ်းကြည့်ပါ: အကြံဉာဏ်တောင်းတဲ့ prompt" },
      text: {
        en: [
          "## Copy, change, and try",
          "\"You are a creative marketing expert. Give me 20 different ideas for [your goal]. The audience is [who]. The budget is [how much]. Make some ideas safe and some very unusual.\"",
          "## Then…",
          "* Pick your top 3",
          "* Ask AI to make each one better, or combine two of them",
          "* Add your own experience to make it yours",
        ].join("\n"),
        my: [
          "## ကူး၊ ပြင်ပြီး စမ်းကြည့်ပါ",
          "\"မင်းဟာ ဖန်တီးနိုင်စွမ်းမြင့်တဲ့ marketing ကျွမ်းကျင်သူ တစ်ယောက်ပါ။ [ကိုယ့်ရည်မှန်းချက်] အတွက် မတူညီတဲ့ အကြံဉာဏ် ၂၀ ပေးပါ။ ပရိသတ်က [ဘယ်သူ] ပါ။ ဘတ်ဂျက်က [ဘယ်လောက်] ပါ။ တချို့ အကြံဉာဏ်တွေကို စိတ်ချရအောင်၊ တချို့ကို အရမ်း ထူးဆန်းအောင် လုပ်ပေးပါ။\"",
          "## ပြီးရင်…",
          "* အကောင်းဆုံး ၃ ခု ရွေးပါ",
          "* တစ်ခုချင်းစီကို ပိုကောင်းအောင် ဒါမှမဟုတ် နှစ်ခုကို ပေါင်းပေးဖို့ AI ကို တောင်းပါ",
          "* ကိုယ့်ကိုယ်ပိုင် အတွေ့အကြုံကို ထည့်ပြီး ကိုယ့်ဟာ ဖြစ်အောင် လုပ်ပါ",
        ].join("\n"),
      },
    },

    // 3. Tech terms
    terms: [
      { term: "Brainstorming",
        en: "Coming up with many ideas quickly, without judging them yet.",
        my: "အကြံဉာဏ်တွေကို ချက်ချင်း မဆုံးဖြတ်သေးဘဲ အများကြီး မြန်မြန် ထုတ်တာပါ။" },
      { term: "Constraint",
        en: "A limit you set (like budget, length or audience) that pushes AI to give more focused and creative answers.",
        my: "ဘတ်ဂျက်၊ အရှည်၊ ပရိသတ် စတဲ့ ကိုယ်သတ်မှတ်တဲ့ ကန့်သတ်ချက်ပါ။ AI ကို ပိုအာရုံစိုက်ပြီး ပိုဖန်တီးနိုင်တဲ့ အဖြေတွေ ပေးစေပါတယ်။" },
      { term: "Ideation",
        en: "The process of coming up with new ideas and then shaping the best ones into something useful.",
        my: "အကြံဉာဏ်အသစ်တွေ ထုတ်ပြီး အကောင်းဆုံးတွေကို အသုံးဝင်တဲ့ အရာတစ်ခုအဖြစ် ပုံဖော်တဲ့ လုပ်ငန်းစဉ်ပါ။" },
      { term: "Homogenization",
        en: "When things become too similar. With AI, it means many people's ideas or writing starting to look alike.",
        my: "အရာတွေ အရမ်း ဆင်တူလာတာပါ။ AI နဲ့ဆိုရင် လူအများရဲ့ အကြံဉာဏ် ဒါမှမဟုတ် အရေးအသားတွေ တစ်ပုံစံတည်း ဖြစ်လာတာကို ဆိုလိုပါတယ်။" },
    ],

    // 4. How to be a co-intelligence
    coIntelligence: [
      { en: "Next time you need ideas, ask AI for 20, not 1. Then choose and improve.",
        my: "နောက်တစ်ခါ အကြံဉာဏ် လိုရင် AI ကို ၁ ခု မဟုတ်ဘဲ ၂၀ တောင်းပါ။ ပြီးရင် ရွေးပြီး ပိုကောင်းအောင် ပြင်ပါ။" },
      { en: "Use AI for a first draft, but always add your own stories, examples and voice.",
        my: "ပထမမူကြမ်းအတွက် AI ကို သုံးပါ။ ဒါပေမဲ့ ကိုယ်ပိုင် ဇာတ်လမ်း၊ ဥပမာနဲ့ ကိုယ်ပိုင်အသံကို အမြဲ ထည့်ပါ။" },
      { en: "For personal messages (thank-you notes, letters to people you care about), think twice before pressing \"the button\".",
        my: "ကျေးဇူးတင်စာ၊ ကိုယ်ဂရုစိုက်တဲ့ လူတွေဆီ စာ စတဲ့ ကိုယ်ရေးကိုယ်တာ စာတွေအတွက် \"ခလုတ်\" ကို မနှိပ်ခင် နှစ်ခါ စဉ်းစားပါ။" },
      { en: "Train your taste: read, look and listen widely, so you can tell which AI ideas are actually good.",
        my: "ကိုယ့်ရဲ့ ရွေးချယ်နိုင်စွမ်း (taste) ကို လေ့ကျင့်ပါ။ AI ရဲ့ ဘယ်အကြံဉာဏ်က တကယ်ကောင်းလဲ ခွဲခြားနိုင်အောင် များများ ဖတ်ပါ၊ ကြည့်ပါ၊ နားထောင်ပါ။" },
    ],

    // 5. My reflection: Anna wrote this ✍️ ("## " = title, each line = a paragraph)
    reflection: {
      en: [
        "## Creating With AI, Not Against It",
        "This chapter made me rethink my understanding of creativity. I used to think creativity was something uniquely human because it comes from our imagination, experiences, and ability to see things differently. However, AI has shown that it can also generate unusual ideas, make unexpected connections, and sometimes produce better ideas than humans.",
        "I also found the discussion about \"The Button\" interesting. If AI can write emails, speeches, and even personal messages with just one click, what happens to the value of the effort behind them? Sometimes, the time and thought we put into creating something are what make it meaningful. If everything becomes effortless, I wonder whether we might gradually lose some of the personal connection.",
        "Personally, I don't see AI as something that takes creativity away from humans. Instead, I see it as something that can expand our imagination and help us explore possibilities we might not have considered before. But I also believe that we shouldn't depend on it so much that we stop developing our own ability to think and create.",
        "AI can help us generate ideas, but it is still our own experiences, judgment, taste and personal perspective that give those ideas meaning. I don't think the future of creativity is about competing with AI. It is about learning how to create with it without losing what makes our work uniquely human.",
      ].join("\n"),
      my: [
        "## AI ကို ပြိုင်ဘက်မဟုတ်ဘဲ အတူဖန်တီးခြင်း",
        "ဒီအခန်းက ဖန်တီးနိုင်စွမ်း (creativity) အပေါ် ကျွန်မရဲ့ နားလည်မှုကို ပြန်စဉ်းစားမိစေပါတယ်။ ဖန်တီးနိုင်စွမ်းဟာ ကျွန်ုပ်တို့ရဲ့ စိတ်ကူးစိတ်သန်း၊ အတွေ့အကြုံနဲ့ အရာတွေကို မတူညီတဲ့ ရှုထောင့်က မြင်နိုင်စွမ်းကနေ လာတာမို့ လူသားတွေမှာပဲ ရှိတဲ့ အရာလို့ ကျွန်မ ထင်ခဲ့ပါတယ်။ ဒါပေမဲ့ AI ဟာလည်း ထူးခြားတဲ့ အကြံဉာဏ်တွေ ထုတ်ပေးနိုင်တယ်၊ မထင်မှတ်တဲ့ ဆက်စပ်မှုတွေ လုပ်နိုင်တယ်၊ တစ်ခါတလေ လူတွေထက် ပိုကောင်းတဲ့ အကြံဉာဏ်တွေတောင် ထုတ်ပေးနိုင်တယ် ဆိုတာ ပြခဲ့ပါတယ်။",
        "\"The Button\" (ခလုတ်) အကြောင်း ဆွေးနွေးချက်ကိုလည်း စိတ်ဝင်စားမိပါတယ်။ AI က email၊ မိန့်ခွန်းနဲ့ ကိုယ်ရေးကိုယ်တာ စာတွေကိုတောင် တစ်ချက်နှိပ်ရုံနဲ့ ရေးပေးနိုင်ရင် အဲဒီနောက်ကွယ်က ကြိုးစားအားထုတ်မှုရဲ့ တန်ဖိုး ဘာဖြစ်သွားမလဲ? တစ်ခါတလေ တစ်ခုခုကို ဖန်တီးဖို့ ကိုယ်ပေးခဲ့တဲ့ အချိန်နဲ့ အတွေးတွေကပဲ အဲဒါကို အဓိပ္ပာယ်ရှိစေတာပါ။ အရာအားလုံး အားစိုက်စရာ မလိုတော့ရင် ကိုယ်ပိုင် ဆက်ဆံရေး/ချိတ်ဆက်မှုတွေ တဖြည်းဖြည်း ဆုံးရှုံးသွားမလားလို့ တွေးမိပါတယ်။",
        "ကျွန်မ ကိုယ်တိုင်ကတော့ AI ကို လူတွေဆီက ဖန်တီးနိုင်စွမ်းကို ယူသွားမယ့် အရာလို့ မမြင်ပါဘူး။ ကျွန်ုပ်တို့ရဲ့ စိတ်ကူးစိတ်သန်းကို ချဲ့ထွင်ပေးပြီး အရင်က မစဉ်းစားမိခဲ့တဲ့ ဖြစ်နိုင်ခြေတွေကို စူးစမ်းနိုင်အောင် ကူညီပေးမယ့် အရာလို့ မြင်ပါတယ်။ ဒါပေမဲ့ ကိုယ်တိုင် တွေးတော ဖန်တီးနိုင်စွမ်းကို ဆက်မမြှင့်တင်တော့တဲ့အထိ AI ကို အရမ်း မမှီခိုသင့်ဘူးလို့လည်း ယုံကြည်ပါတယ်။",
        "AI က အကြံဉာဏ်တွေ ထုတ်ဖို့ ကူညီနိုင်ပေမယ့် အဲဒီ အကြံဉာဏ်တွေကို အဓိပ္ပာယ်ရှိစေတာကတော့ ကိုယ့်ရဲ့ အတွေ့အကြုံ၊ ဆုံးဖြတ်နိုင်စွမ်း (judgment)၊ ရွေးချယ်နိုင်စွမ်း (taste) နဲ့ ကိုယ်ပိုင်ရှုထောင့်တွေပဲ ဖြစ်ပါတယ်။ ဖန်တီးနိုင်စွမ်းရဲ့ အနာဂတ်ဟာ AI နဲ့ ယှဉ်ပြိုင်ဖို့ မဟုတ်ဘူးလို့ ကျွန်မ ထင်ပါတယ်။ ကိုယ့်အလုပ်ကို လူသားဆန်ဆန် ထူးခြားစေတဲ့ အရာတွေကို မဆုံးရှုံးဘဲ AI နဲ့အတူ ဖန်တီးတတ်အောင် သင်ယူဖို့ပါ။",
      ].join("\n"),
    },

    // 6. Questions I still have: Anna wrote these ✍️
    questions: [
      { en: "If AI can generate better ideas than humans, what makes human creativity special?",
        my: "AI က လူတွေထက် ပိုကောင်းတဲ့ အကြံဉာဏ်တွေ ထုတ်ပေးနိုင်ရင် လူသားရဲ့ ဖန်တီးနိုင်စွမ်းကို ဘာက ထူးခြားစေတာလဲ?" },
    ],
  },
  {
    id: 6,
    part: 2,
    status: "done",
    title: { en: "AI as a Coworker", my: "လုပ်ဖော်ကိုင်ဖက်အဖြစ် AI" },

    // 1. Big idea
    bigIdea: {
      en: "AI won't simply replace whole jobs. It changes the tasks inside them. Studies show AI can make workers much faster and better, but only when they know where AI is strong, where it is weak, and stay alert. The real question is not \"Will AI take my job?\" but \"Which of my tasks should I keep, share, or hand over?\"",
      my: "AI က အလုပ်တစ်ခုလုံးကို ရိုးရိုး အစားထိုးသွားမှာ မဟုတ်ပါဘူး။ အလုပ်ထဲက လုပ်ငန်းတာဝန် (task) တွေကို ပြောင်းလဲစေတာပါ။ AI ဟာ ဘယ်နေရာမှာ တော်ပြီး ဘယ်နေရာမှာ အားနည်းလဲ သိပြီး သတိရှိရှိ သုံးရင် ဝန်ထမ်းတွေကို အများကြီး ပိုမြန်ပြီး ပိုကောင်းအောင် လုပ်ပေးနိုင်တယ်လို့ လေ့လာမှုတွေက ပြပါတယ်။ တကယ့်မေးခွန်းက \"AI က ကျွန်မအလုပ်ကို ယူသွားမလား?\" မဟုတ်ဘဲ \"ကျွန်မရဲ့ ဘယ် task တွေကို ကိုယ်တိုင်လုပ်မလဲ၊ မျှဝေမလဲ၊ လွှဲပေးမလဲ?\" ဆိုတာပါ။",
    },

    // 2. Key lessons
    lessons: [
      { en: "**The BCG consultant study:** hundreds of consultants at Boston Consulting Group were tested with and without AI. On tasks inside AI's \"jagged frontier\", AI users finished more tasks, worked about 25% faster, and produced much higher quality work. But on a task just outside the frontier, AI users were more likely to get the wrong answer than people without AI.",
        my: "**BCG အတိုင်ပင်ခံ လေ့လာမှု:** Boston Consulting Group က အတိုင်ပင်ခံ (consultant) ရာနဲ့ချီကို AI နဲ့ရော AI မပါဘဲရော စမ်းသပ်ခဲ့ပါတယ်။ AI ရဲ့ \"jagged frontier\" အတွင်းက task တွေမှာ AI သုံးသူတွေဟာ task ပိုများများ ပြီးခဲ့တယ်၊ ၂၅% လောက် ပိုမြန်ခဲ့ပြီး အရည်အသွေး အများကြီး ပိုကောင်းခဲ့ပါတယ်။ ဒါပေမဲ့ frontier ရဲ့ အပြင်ဘက်နည်းနည်းက task တစ်ခုမှာတော့ AI သုံးသူတွေက AI မသုံးသူတွေထက် အဖြေမှား ပိုရခဲ့ပါတယ်။" },
      { en: "**Falling asleep at the wheel:** when AI is very good, people tend to trust it too much and stop checking carefully, so they miss its mistakes. A \"perfect-looking\" AI can make us lazier than a clearly imperfect one.",
        my: "**Falling asleep at the wheel:** AI ကို အလွန်အမင်း ယုံကြည်အားကိုးမိပြီး ကိုယ်တိုင်စစ်ဆေးဖို့ သတိလက်လွတ်ဖြစ်သွားခြင်း။" },
      { en: "**Centaurs vs. Cyborgs:** two ways to work with AI. **Centaurs** divide the work clearly: \"I do this part, AI does that part.\" **Cyborgs** blend their work with AI closely, going back and forth sentence by sentence. Both can work well.",
        my: "**Centaur နဲ့ Cyborg:** AI နဲ့ အလုပ်လုပ်တဲ့ နည်းလမ်း နှစ်မျိုးပါ။ **Centaur** တွေက \"ဒီအပိုင်းကို ကျွန်မလုပ်မယ်၊ ဟိုအပိုင်းကို AI လုပ်မယ်\" ဆိုပြီး အလုပ်ကို ရှင်းရှင်းလင်းလင်း ခွဲဝေပါတယ်။ **Cyborg** တွေကတော့ စာကြောင်းတစ်ကြောင်းချင်း အပြန်အလှန် လုပ်ရင်း AI နဲ့ အလုပ်ကို နီးနီးကပ်ကပ် ရောနှောလုပ်ပါတယ်။ နှစ်မျိုးလုံး ထိရောက်နိုင်ပါတယ်။" },
      { en: "**Three kinds of tasks:** **Just Me** tasks are ones you keep human, because they matter personally or AI isn't good at them. **Delegated** tasks are ones AI does, but you carefully check. **Automated** tasks are ones AI can do on its own (still rare today).",
        my: "**အလုပ်တာဝန် အမျိုးအစား သုံးမျိုး (Three kinds of tasks)**\n**Just Me (ကိုယ်တိုင်လုပ်ဆောင်ရမည့် အလုပ်များ):** ကိုယ်တိုင်လုပ်ဆောင်ဖို့ ရွေးချယ်ထားတဲ့ အလုပ်တွေဖြစ်တယ်။ အကြောင်းကတော့ အဲဒီအလုပ်တွေဟာ ကိုယ့်အတွက် ကိုယ်ပိုင်အဓိပ္ပာယ်နဲ့ အရေးပါမှုရှိတာကြောင့်ဖြစ်စေ၊ AI က အဲဒီအလုပ်တွေကို ကောင်းကောင်းမလုပ်နိုင်သေးတာကြောင့်ဖြစ်စေ ဖြစ်တယ်။\n**Delegated (AI ကို လွှဲအပ်ထားတဲ့ အလုပ်များ):** AI ကို လုပ်ဆောင်စေတဲ့ အလုပ်တွေဖြစ်ပေမဲ့ AI ရဲ့ လုပ်ဆောင်ချက်နဲ့ ရလဒ်တွေကို လူက သေချာပြန်လည်စစ်ဆေးဖို့ လိုအပ်တယ်။\n**Automated (အလိုအလျောက် လုပ်ဆောင်နိုင်တဲ့ အလုပ်များ):** AI က လူရဲ့ တိုက်ရိုက်ကြီးကြပ်မှုမလိုဘဲ ကိုယ်တိုင်လုပ်ဆောင်နိုင်တဲ့ အလုပ်တွေဖြစ်တယ်။ (လက်ရှိအချိန်မှာတော့ ဒီလိုအလုပ်မျိုးတွေ ရှားပါးနေသေးတယ်။)" },
      { en: "**Secret Cyborgs:** many workers already use AI quietly but hide it, because of company rules, fear of looking lazy, or worry their job will be cut. Companies that reward people for sharing how they use AI will learn much faster.",
        my: "**Secret Cyborgs (လျှို့ဝှက်စွာ AI အသုံးပြုနေသူများ):** အလုပ်သမားအများအပြားဟာ AI ကို အသုံးပြုနေကြပေမဲ့ အဲဒီအကြောင်းကို တိတ်တဆိတ် ဖုံးကွယ်ထားတတ်ကြတယ်။ အကြောင်းရင်းတွေကတော့ ကုမ္ပဏီရဲ့ စည်းမျဉ်းစည်းကမ်းတွေကြောင့်၊ AI သုံးတာကို သူများက အလုပ်ပျင်းတယ်လို့ ထင်မှာစိုးရိမ်တာကြောင့်၊ ဒါမှမဟုတ် AI ကြောင့် ကိုယ့်အလုပ်အကိုင် ဆုံးရှုံးသွားမှာကို စိုးရိမ်တာကြောင့် ဖြစ်တယ်။\nAI ကို ဘယ်လိုအသုံးပြုနေကြတယ်ဆိုတာ ပွင့်ပွင့်လင်းလင်း မျှဝေတဲ့သူတွေကို အသိအမှတ်ပြုအားပေးတဲ့ ကုမ္ပဏီတွေဟာ AI ကို ပိုမိုမြန်ဆန်စွာ သင်ယူအသုံးချနိုင်လာကြမယ်။" },
      { en: "**AI as a skill leveller:** in studies, the lower performers often improved the most when using AI, which closes the gap between beginners and experts. This is good news for people who are new to a job.",
        my: "**AI as a Skill Leveller (AI က ကျွမ်းကျင်မှုအဆင့် ကွာဟချက်ကို လျှော့ချပေးခြင်း):** လေ့လာမှုများအရ AI ကို အသုံးပြုတဲ့အခါ စွမ်းဆောင်ရည်နိမ့်သူတွေဟာ တခြားသူတွေထက် ပိုမိုတိုးတက်လာလေ့ရှိကြတယ်။ ဒါကြောင့် လုပ်ငန်းအတွေ့အကြုံနည်းသူတွေနဲ့ ကျွမ်းကျင်သူတွေကြားက စွမ်းဆောင်ရည်ကွာဟချက်ကို လျှော့ချပေးနိုင်တယ်။ ဒါဟာ အလုပ်တစ်ခုကို အသစ်စတင်ဝင်ရောက်လုပ်ကိုင်သူတွေအတွက် သတင်းကောင်းတစ်ခု ဖြစ်တယ်။\n**အဓိကဆိုလိုရင်း:** AI ဟာ အလုပ်အသစ်စလုပ်သူတွေကို အတွေ့အကြုံရှိသူတွေနဲ့ ပိုမိုနီးစပ်တဲ့ စွမ်းဆောင်ရည်အဆင့်တစ်ခုအထိ ရောက်ရှိလာနိုင်အောင် ကူညီပေးနိုင်တယ်။" },
    ],

    // Special box
    spotlight: {
      title: { en: "Sort your tasks", my: "ကိုယ့် task တွေကို ခွဲခြားကြည့်ပါ" },
      text: {
        en: [
          "## Just Me",
          "Personal or important work you want to do yourself, e.g. a thank-you message to your team.",
          "## Delegated",
          "AI does a first draft, you check it, e.g. a daily site report or meeting minutes.",
          "## Automated",
          "AI handles it alone, e.g. sorting files or formatting a table (only for low-risk work).",
        ].join("\n"),
        my: [
          "## Just Me (ကိုယ်တိုင်)",
          "ကိုယ်တိုင် လုပ်ချင်တဲ့ ကိုယ်ရေးကိုယ်တာ ဒါမှမဟုတ် အရေးကြီးတဲ့ အလုပ်။ ဥပမာ အဖွဲ့ကို ကျေးဇူးတင်စာ။",
          "## Delegated (လွှဲပေး)",
          "AI က မူကြမ်း ရေးပေး၊ ကိုယ်က စစ်ဆေး။ ဥပမာ နေ့စဉ် site report ဒါမှမဟုတ် အစည်းအဝေး မှတ်တမ်း။",
          "## Automated (အလိုအလျောက်)",
          "AI တစ်ခုတည်း လုပ်ပေး။ ဥပမာ ဖိုင်တွေ စီတာ၊ ဇယား format လုပ်တာ (အန္တရာယ်နည်းတဲ့ အလုပ်တွေအတွက်သာ)။",
        ].join("\n"),
      },
    },

    // 3. Tech terms
    terms: [
      { term: "Centaur",
        en: "A way of working where you clearly split tasks between yourself and AI.",
        my: "ကိုယ်နဲ့ AI ကြား task တွေကို ရှင်းရှင်းလင်းလင်း ခွဲဝေပြီး အလုပ်လုပ်တဲ့ နည်းလမ်းပါ။" },
      { term: "Cyborg",
        en: "A way of working where you and AI work together closely on the same task, step by step.",
        my: "task တစ်ခုတည်းပေါ်မှာ ကိုယ်နဲ့ AI အဆင့်ဆင့် နီးနီးကပ်ကပ် ပူးပေါင်းလုပ်တဲ့ နည်းလမ်းပါ။" },
      { term: "Automation",
        en: "When a machine or software does a task by itself, without a person doing each step.",
        my: "လူက အဆင့်တိုင်း မလုပ်ဘဲ စက် ဒါမှမဟုတ် software က task တစ်ခုကို သူ့ဘာသာ လုပ်တာပါ။" },
      { term: "Productivity",
        en: "How much useful work you get done in a certain amount of time.",
        my: "သတ်မှတ်ထားတဲ့ အချိန်အတွင်း အသုံးဝင်တဲ့ အလုပ် ဘယ်လောက် ပြီးမြောက်လဲ ဆိုတာပါ။" },
      { term: "Secret Cyborg",
        en: "A worker who uses AI to do their job but keeps it hidden from their boss or company.",
        my: "ကိုယ့်အလုပ်မှာ AI ကို သုံးပေမယ့် အထက်လူကြီး ဒါမှမဟုတ် ကုမ္ပဏီကို ဖုံးကွယ်ထားတဲ့ ဝန်ထမ်းပါ။" },
    ],

    // 4. How to be a co-intelligence
    coIntelligence: [
      { en: "List your weekly tasks and sort them into Just Me, Delegated and Automated.",
        my: "ကိုယ့်ရဲ့ အပတ်စဉ် task တွေကို စာရင်းလုပ်ပြီး Just Me၊ Delegated၊ Automated ဆိုပြီး ခွဲခြားပါ။" },
      { en: "Stay awake at the wheel: the better AI's answer looks, the more carefully you should check the key facts and numbers.",
        my: "စတီယာရင်ကိုင်ရင်း မအိပ်ပါနဲ့။ AI ရဲ့ အဖြေက ပိုကောင်းပုံပေါ်လေ အဓိကအချက်အလက်နဲ့ ကိန်းဂဏန်းတွေကို ပိုသေချာ စစ်ဆေးသင့်လေပါပဲ။" },
      { en: "Try both styles: be a Centaur for important documents, and a Cyborg when brainstorming or editing.",
        my: "နှစ်မျိုးလုံး စမ်းကြည့်ပါ။ အရေးကြီးတဲ့ စာရွက်စာတမ်းတွေအတွက် Centaur ဖြစ်ပြီး brainstorm လုပ်တာ၊ ပြင်ဆင်တာတွေမှာ Cyborg ဖြစ်ပါ။" },
      { en: "Be open: follow your company's AI rules, and share useful AI tricks with your team instead of hiding them.",
        my: "ပွင့်ပွင့်လင်းလင်း ရှိပါ။ ကုမ္ပဏီရဲ့ AI စည်းမျဉ်းတွေကို လိုက်နာပြီး အသုံးဝင်တဲ့ AI နည်းလမ်းတွေကို ဖုံးမထားဘဲ အဖွဲ့နဲ့ မျှဝေပါ။" },
    ],

    // 5. My reflection: Anna wrote this ✍️ ("## " = title, each line = a paragraph)
    reflection: {
      en: [
        "## Working with AI",
        "This chapter changed the way I think about AI and the future of work. I used to think the biggest question was whether AI would replace human jobs. However, I now realise that AI may not replace an entire job but can change how individual tasks are performed.",
        "Another important lesson is falling asleep at the wheel. When AI produces convincing answers, it is easy to trust everything it says. But being productive does not mean accepting every answer without question. Human judgement, critical thinking, and careful checking are still essential.",
        "I also found the three types of tasks interesting: Just Me, Delegated, and Automated. They made me realise that not every task should be handed over to AI. Some tasks require human understanding and personal judgement, while others can be completed more efficiently with AI assistance.",
        "The goal is not to become someone who can ask AI to do everything. The goal is to become someone who understands enough to know what to ask, what to trust, and what to question.",
        "That, to me, is the real meaning of AI as a co-worker.",
      ].join("\n"),
      my: [
        "## AI နဲ့ အတူ အလုပ်လုပ်ခြင်း",
        "ဒီအခန်းက AI နဲ့ အလုပ်ရဲ့ အနာဂတ်အပေါ် ကျွန်မ တွေးပုံကို ပြောင်းလဲစေခဲ့ပါတယ်။ အရင်က အကြီးဆုံးမေးခွန်းဟာ AI က လူတွေရဲ့ အလုပ်ကို အစားထိုးမလား ဆိုတာလို့ ထင်ခဲ့ပါတယ်။ ဒါပေမဲ့ AI ဟာ အလုပ်တစ်ခုလုံးကို အစားမထိုးဘဲ task တစ်ခုချင်းစီကို လုပ်ဆောင်ပုံကို ပြောင်းလဲစေနိုင်တယ် ဆိုတာ အခု သဘောပေါက်လာပါတယ်။",
        "နောက်ထပ် အရေးကြီးတဲ့ သင်ခန်းစာကတော့ Falling asleep at the wheel ပါ။ AI က ယုံကြည်လောက်တဲ့ အဖြေတွေ ထုတ်ပေးတဲ့အခါ သူပြောသမျှကို ယုံလိုက်ဖို့ လွယ်ပါတယ်။ ဒါပေမဲ့ productive ဖြစ်တယ် ဆိုတာ အဖြေတိုင်းကို မမေးမြန်းဘဲ လက်ခံတာ မဟုတ်ပါဘူး။ လူ့ဆုံးဖြတ်နိုင်စွမ်း (judgement)၊ ဝေဖန်ပိုင်းခြားတွေးခေါ်မှု (critical thinking) နဲ့ သေချာ စစ်ဆေးတာတွေက အခုထိ မရှိမဖြစ် လိုအပ်ပါတယ်။",
        "Just Me၊ Delegated နဲ့ Automated ဆိုတဲ့ task အမျိုးအစား သုံးမျိုးကိုလည်း စိတ်ဝင်စားမိပါတယ်။ task တိုင်းကို AI ဆီ လွှဲပေးသင့်တာ မဟုတ်ဘူး ဆိုတာ သဘောပေါက်စေပါတယ်။ တချို့ task တွေက လူ့နားလည်မှုနဲ့ ကိုယ်ပိုင်ဆုံးဖြတ်ချက် လိုအပ်ပြီး တချို့ကတော့ AI ရဲ့ အကူအညီနဲ့ ပိုထိရောက်စွာ ပြီးမြောက်နိုင်ပါတယ်။",
        "ရည်မှန်းချက်က AI ကို အရာအားလုံး လုပ်ခိုင်းတတ်သူ ဖြစ်ဖို့ မဟုတ်ပါဘူး။ ဘာကို မေးရမလဲ၊ ဘာကို ယုံရမလဲ၊ ဘာကို ပြန်မေးခွန်းထုတ်ရမလဲ ဆိုတာ သိလောက်အောင် နားလည်တဲ့သူ ဖြစ်ဖို့ပါ။",
        "ကျွန်မအတွက်တော့ ဒါဟာ AI ကို လုပ်ဖော်ကိုင်ဖက်အဖြစ် မြင်ခြင်းရဲ့ တကယ့်အဓိပ္ပာယ်ပါပဲ။",
      ].join("\n"),
    },

    // 6. Questions I still have: Anna wrote these ✍️
    questions: [
      { en: "Have you ever used AI to complete a task that you initially didn't know how to do?",
        my: "အစပိုင်းမှာ ဘယ်လိုလုပ်ရမှန်း မသိခဲ့တဲ့ task တစ်ခုကို AI သုံးပြီး ပြီးမြောက်အောင် လုပ်ဖူးပါသလား?" },
      { en: "Which tasks in your current work would you keep for yourself, delegate to AI, or automate?",
        my: "လက်ရှိ ကိုယ့်အလုပ်ထဲက ဘယ် task တွေကို ကိုယ်တိုင်လုပ်မလဲ၊ AI ကို လွှဲပေးမလဲ၊ ဒါမှမဟုတ် အလိုအလျောက် လုပ်ဆောင်စေမလဲ?" },
    ],
  },
  {
    id: 7,
    part: 2,
    status: "done",
    title: { en: "AI as a Tutor", my: "ဆရာအဖြစ် AI" },

    // 1. Big idea
    bigIdea: {
      en: "AI is shaking up education. It can do students' homework for them, which breaks many old ways of teaching. But it can also be a patient personal tutor for anyone, anytime. The key is to use AI to help us learn and think, not to skip the learning, because we still need our own knowledge to judge what AI tells us.",
      my: "AI ဟာ ပညာရေးလောကကို အကြီးအကျယ် ပြောင်းလဲနေပါတယ်။ ကျောင်းသားတွေရဲ့ အိမ်စာတွေကိုတောင် လုပ်ပေးနိုင်တာကြောင့် ရိုးရာသင်ကြားရေးနည်းလမ်း အများအပြားအတွက် စိန်ခေါ်မှုတစ်ခု ဖြစ်လာပါတယ်။ ဒါပေမဲ့ တစ်ဖက်မှာလည်း AI ဟာ ဘယ်သူမဆို၊ ဘယ်အချိန်မဆို မေးမြန်းသင်ယူနိုင်တဲ့ စိတ်ရှည်လက်ရှည်ရှိတဲ့ ကိုယ်ပိုင်ဆရာတစ်ယောက်လို ဖြစ်လာနိုင်ပါတယ်။\nအရေးကြီးတာက AI ကို ကိုယ်တိုင်သင်ယူစရာမလိုအောင် အသုံးပြုဖို့မဟုတ်ဘဲ ပိုမိုနားလည်လာဖို့၊ ကိုယ်တိုင်တွေးခေါ်တတ်လာဖို့ အသုံးချဖို့ပါ။ ဘာကြောင့်လဲဆိုတော့ AI ပေးတဲ့အဖြေတွေကို မှန်၊ မမှန် ခွဲခြားဆုံးဖြတ်နိုင်ဖို့ ကိုယ်ပိုင်အသိပညာနဲ့ နားလည်မှု ရှိနေဖို့ လိုအပ်နေဆဲဖြစ်လို့ပါ။",
    },

    // 2. Key lessons
    lessons: [
      { en: "**The \"2 Sigma\" problem:** in the 1980s, education researcher Benjamin Bloom found that students with a one-on-one tutor did dramatically better than students in a normal class (the average tutored student beat about 98% of the class). The problem: personal tutors are too expensive for most people. AI could finally make a tutor available to everyone.",
        my: "**\"2 Sigma\" ပြဿနာ (ကိုယ်ပိုင်ဆရာနဲ့ သင်ယူခြင်းရဲ့ အကျိုးကျေးဇူး):** ၁၉၈၀ ပြည့်လွန်နှစ်တွေမှာ ပညာရေးသုတေသီ Benjamin Bloom က တစ်ဦးချင်း သင်ကြားပေးတဲ့ ကိုယ်ပိုင်ဆရာ (one-on-one tutor) ရှိတဲ့ ကျောင်းသားတွေဟာ ပုံမှန်စာသင်ခန်းထဲက ကျောင်းသားတွေထက် သင်ယူမှုရလဒ် သိသိသာသာ ပိုကောင်းကြောင်း တွေ့ရှိခဲ့ပါတယ်။ ပျမ်းမျှအားဖြင့် သူတို့ဟာ ပုံမှန်အတန်းထဲက ကျောင်းသား ၉၈ ရာခိုင်နှုန်းလောက်ထက် ပိုမိုကောင်းမွန်တဲ့ ရလဒ်တွေ ရရှိခဲ့ကြပါတယ်။ ဒါပေမဲ့ လူတိုင်းအတွက် ကိုယ်ပိုင်ဆရာ ငှားရမ်းဖို့က ငွေကြေးအရ မလွယ်ကူပါဘူး။ AI ကတော့ ဒီလို တစ်ဦးချင်း သင်ကြားမှုကို လူတိုင်း လက်လှမ်းမီလာစေဖို့ အခွင့်အလမ်း ဖန်တီးပေးနိုင်ပါတယ်။" },
      { en: "**The Homework Apocalypse:** AI can now write essays, solve problems and answer homework questions in seconds, and AI-detection tools don't work reliably. This means homework and essays can no longer prove that a student has learned something. Schools need new ways to teach and test.",
        my: "**အိမ်စာအတွက် စိန်ခေါ်မှု (Homework Apocalypse):** AI ဟာ စာစီစာကုံးရေးတာ၊ သင်္ချာပုစ္ဆာတွက်တာနဲ့ အိမ်စာမေးခွန်းတွေ ဖြေတာကို စက္ကန့်ပိုင်းအတွင်း လုပ်ဆောင်ပေးနိုင်လာပါပြီ။ ဒါ့အပြင် AI အသုံးပြုထားခြင်း ရှိ၊ မရှိ စစ်ဆေးတဲ့ ကိရိယာတွေကလည်း အပြည့်အဝ ယုံကြည်စိတ်ချရတာ မဟုတ်ပါဘူး။ ဒါကြောင့် အိမ်စာနဲ့ စာစီစာကုံးတွေဟာ ကျောင်းသားတစ်ယောက် တကယ်နားလည်သင်ယူထားကြောင်း သက်သေပြဖို့ မလုံလောက်တော့ပါဘူး။ ကျောင်းတွေဟာ ကျောင်းသားတွေရဲ့ တကယ့်နားလည်မှုနဲ့ စွမ်းရည်ကို တိုင်းတာနိုင်မယ့် သင်ကြားရေးနဲ့ စစ်ဆေးအကဲဖြတ်ရေး နည်းလမ်းအသစ်တွေ ရှာဖွေဖို့ လိုအပ်လာပါတယ်။" },
      { en: "**The calculator lesson:** when calculators became common, many people feared students would never learn maths. Instead, schools adapted: they still teach the basics, then let students use calculators for harder problems. AI may follow a similar path, changing what and how we learn rather than ending learning.",
        my: "**ဂဏန်းပေါင်းစက်က ပေးတဲ့ သင်ခန်းစာ (The Calculator Lesson):** ဂဏန်းပေါင်းစက်တွေ စတင်တွင်ကျယ်လာချိန်မှာ ကျောင်းသားတွေ သင်္ချာကို မတတ်တော့မှာ စိုးရိမ်ခဲ့ကြပါတယ်။ ဒါပေမဲ့ ပညာရေးစနစ်က အဲဒီနည်းပညာနဲ့ လိုက်လျောညီထွေ ပြောင်းလဲနိုင်ခဲ့ပါတယ်။ အခြေခံသင်္ချာကို ဆက်လက်သင်ကြားပေးရင်း ပိုမိုရှုပ်ထွေးတဲ့ တွက်ချက်မှုတွေအတွက် ဂဏန်းပေါင်းစက် အသုံးပြုခွင့်ပေးခဲ့ပါတယ်။ AI နဲ့လည်း အလားတူပါပဲ။ AI ဟာ သင်ယူမှုကို အဆုံးသတ်စေမယ့်အစား ဘာတွေကို သင်ယူသင့်သလဲ၊ ဘယ်လိုသင်ယူသင့်သလဲဆိုတာကို ပြောင်းလဲပေးနိုင်ပါတယ်။" },
      { en: "**You still need the basics:** to spot AI's mistakes, ask good questions and use its answers well, you need your own knowledge. People with real expertise get the most out of AI. Skipping the learning makes us easy to fool.",
        my: "**အခြေခံအသိပညာက အရေးကြီးနေဆဲ (The Fundamentals Still Matter):** AI ရဲ့ အမှားတွေကို သတိပြုမိဖို့၊ မေးခွန်းကောင်းတွေ မေးတတ်ဖို့နဲ့ သူ့ရဲ့အဖြေတွေကို ထိရောက်စွာ အသုံးချနိုင်ဖို့ ကိုယ်ပိုင်အသိပညာ ရှိဖို့ လိုအပ်ပါတယ်။ အကြောင်းအရာတစ်ခုကို အမှန်တကယ် နားလည်ကျွမ်းကျင်ထားသူတွေဟာ AI ကို ပိုမိုထိရောက်စွာ အသုံးချနိုင်ကြပါတယ်။ သင်ယူမှုကို ကျော်သွားပြီး AI အပေါ်ပဲ အားကိုးနေမယ်ဆိုရင် သူ့ရဲ့အမှားတွေကို မသိဘဲ လက်ခံမိနိုင်ပါတယ်။" },
      { en: "**How to use AI as your tutor:** ask it to explain step by step, give examples, quiz you, and give hints instead of the final answer. Tell it your level (\"I'm a beginner\") and ask it to check your understanding.",
        my: "**AI ကို ကိုယ်ပိုင်ဆရာတစ်ယောက်လို ဘယ်လိုအသုံးချမလဲ (How to Use AI as a Tutor):**\n• အကြောင်းအရာတစ်ခုကို အဆင့်ဆင့် နားလည်လွယ်အောင် ရှင်းပြခိုင်းပါ။\n• လက်တွေ့ဥပမာတွေနဲ့ ထပ်မံရှင်းပြခိုင်းပါ။\n• ကိုယ့်ကို ပြန်လည်မေးခွန်းထုတ်ပြီး နားလည်မှုကို စစ်ဆေးခိုင်းပါ။\n• အဖြေကို တန်းမပေးဘဲ ကိုယ်တိုင်စဉ်းစားနိုင်ဖို့ အရိပ်အမြွက် (hint) ပေးခိုင်းပါ။\n• ကိုယ့်ရဲ့ လက်ရှိအဆင့်ကို ပြောပြပါ။ ဥပမာ - \"ကျွန်မက ဒီအကြောင်းအရာကို စတင်လေ့လာနေသူပါ။\"\n• ကိုယ်တကယ် နားလည်ပြီလားဆိုတာ သိနိုင်ဖို့ လေ့ကျင့်ခန်းတွေနဲ့ စစ်ဆေးခိုင်းပါ။\n**မှတ်သားစရာ အချက်တစ်ခု:** AI ကို အဖြေရဖို့အတွက်ပဲ အသုံးပြုမယ်ဆိုရင် ကိုယ်တိုင်သင်ယူခွင့်ကို ဆုံးရှုံးနိုင်ပါတယ်။ ဒါပေမဲ့ AI ကို ကိုယ်ပိုင်ဆရာတစ်ယောက်လို အသုံးပြုမယ်ဆိုရင် ကိုယ့်ရဲ့သင်ယူနိုင်စွမ်းကို ပိုမိုမြှင့်တင်နိုင်ပါတယ်။" },
    ],

    // Special box
    spotlight: {
      title: { en: "Try it: a tutor prompt", my: "စမ်းကြည့်ပါ: ဆရာ prompt တစ်ခု" },
      text: {
        en: [
          "## Copy, change, and try",
          "\"You are a friendly, patient tutor. I'm a beginner learning [topic]. Explain it step by step with simple examples. Don't give me the final answers. Give me hints, then ask me one question at a time to check that I understand.\"",
          "## Good follow-ups",
          "* \"Explain that again in a simpler way.\"",
          "* \"Give me a real-life example from my job.\"",
          "* \"Quiz me with 5 questions.\"",
        ].join("\n"),
        my: [
          "## ကူး၊ ပြင်ပြီး စမ်းကြည့်ပါ",
          "\"မင်းဟာ ဖော်ရွေပြီး စိတ်ရှည်တဲ့ ဆရာ (tutor) တစ်ယောက်ပါ။ ကျွန်မက [ခေါင်းစဉ်] ကို စလေ့လာနေတဲ့ အစပြုသူပါ။ ရိုးရှင်းတဲ့ ဥပမာတွေနဲ့ အဆင့်ဆင့် ရှင်းပြပေးပါ။ နောက်ဆုံးအဖြေတွေ မပေးပါနဲ့။ hint တွေပေးပြီး ကျွန်မ နားလည်မလည် စစ်ဖို့ တစ်ကြိမ်မှာ မေးခွန်းတစ်ခုစီ မေးပါ။\"",
          "## ဆက်မေးလို့ ကောင်းတာတွေ",
          "* \"ဒါကို ပိုရိုးရှင်းအောင် ထပ်ရှင်းပြပေးပါ။\"",
          "* \"ကျွန်မ အလုပ်ထဲက လက်တွေ့ ဥပမာ တစ်ခု ပေးပါ။\"",
          "* \"မေးခွန်း ၅ ခုနဲ့ စစ်ပေးပါ။\"",
        ].join("\n"),
      },
    },

    // 3. Tech terms
    terms: [
      { term: "2 Sigma Problem",
        en: "Benjamin Bloom's finding that one-on-one tutoring makes students perform far better than normal classes, but is too costly to give everyone.",
        my: "တစ်ယောက်ချင်း သင်ပေးတာက ပုံမှန်အတန်းထက် ကျောင်းသားတွေကို အများကြီး ပိုတော်စေပေမယ့် လူတိုင်းကို ပေးဖို့ စရိတ်ကြီးလွန်းတယ် ဆိုတဲ့ Benjamin Bloom ရဲ့ တွေ့ရှိချက်ပါ။" },
      { term: "Homework Apocalypse",
        en: "Mollick's name for the moment when AI can do almost any homework, so homework no longer shows what students really know.",
        my: "AI က အိမ်စာ အားလုံးနီးပါး လုပ်ပေးနိုင်လာလို့ ကျောင်းသားတွေ တကယ် ဘာသိလဲ ဆိုတာ အိမ်စာက မပြနိုင်တော့တဲ့ အချိန်ကို Mollick ပေးထားတဲ့ နာမည်ပါ။" },
      { term: "AI tutor",
        en: "An AI that teaches you one-on-one: explaining, giving examples, asking questions and adjusting to your level.",
        my: "ရှင်းပြတာ၊ ဥပမာ ပေးတာ၊ မေးခွန်းမေးတာ၊ ကိုယ့်အဆင့်နဲ့ ကိုက်အောင် ညှိပေးတာတွေနဲ့ ကိုယ့်ကို တစ်ယောက်ချင်း သင်ပေးတဲ့ AI ပါ။" },
      { term: "AI detector",
        en: "A tool that claims to tell whether text was written by AI. Today these tools are often wrong, so they shouldn't be fully trusted.",
        my: "စာတစ်ခုကို AI ရေးထားလား ခွဲခြားနိုင်တယ်လို့ ဆိုတဲ့ tool ပါ။ ဒီနေ့ ဒီ tool တွေက မကြာခဏ မှားတတ်လို့ အပြည့်အဝ မယုံသင့်ပါဘူး။" },
    ],

    // 4. How to be a co-intelligence
    coIntelligence: [
      { en: "When you learn something new, ask AI for hints and explanations, not finished answers.",
        my: "အသစ်တစ်ခုခု သင်ယူတဲ့အခါ AI ဆီက ပြီးသားအဖြေ မဟုတ်ဘဲ hint နဲ့ ရှင်းလင်းချက်တွေ တောင်းပါ။" },
      { en: "After learning a topic, ask AI to quiz you. If you can't answer without help, you haven't learned it yet.",
        my: "ခေါင်းစဉ်တစ်ခု သင်ပြီးရင် AI ကို မေးခွန်းမေးပြီး စစ်ခိုင်းပါ။ အကူအညီမပါဘဲ မဖြေနိုင်သေးရင် မတတ်သေးဘူးလို့ မှတ်ပါ။" },
      { en: "Keep building your own basics. The more you know, the better you can check and guide AI.",
        my: "ကိုယ့်အခြေခံကို ဆက်တည်ဆောက်ပါ။ ကိုယ်ပိုသိလေ AI ကို ပိုကောင်းကောင်း စစ်ဆေးပြီး လမ်းညွှန်နိုင်လေပါပဲ။" },
      { en: "Use AI to learn the words and rules of a new field fast, e.g. construction terms at work, then confirm with a real expert.",
        my: "နယ်ပယ်သစ်တစ်ခုရဲ့ ဝေါဟာရနဲ့ စည်းမျဉ်းတွေကို မြန်မြန် သင်ဖို့ AI ကို သုံးပါ (ဥပမာ အလုပ်က ဆောက်လုပ်ရေး ဝေါဟာရတွေ)။ ပြီးရင် တကယ့် ကျွမ်းကျင်သူနဲ့ အတည်ပြုပါ။" },
    ],

    // 5. My reflection: Anna wrote this ✍️ (English + Burmese both by Anna; "## " = title)
    reflection: {
      en: "## Learning, Not Just Answers\nI realised that using AI to get answers is not the same as actually learning something. If we always let AI do our homework or solve our problems, we might finish tasks faster without developing our own knowledge and critical thinking skills.\nThis reminded me of my own learning journey. When I study programming or explore a new topic, I shouldn't simply ask AI to give me the answer. Instead, I should ask it to explain concepts step by step, give me hints, challenge my understanding, and help me discover the answers myself.\nMy biggest takeaway from this chapter is that AI should not replace our ability to think; it should help us think better. The more knowledge we build ourselves, the better we can use AI and judge whether its answers are reliable.",
      my: "## အဖြေထက် သင်ယူမှုက ပိုအရေးကြီးတယ်\nAI ဆီက အဖြေရယူတာနဲ့ ကိုယ်တိုင်တကယ် သင်ယူတာဟာ မတူညီဘူးဆိုတာကို သဘောပေါက်လာပါတယ်။ အိမ်စာတွေ၊ ပြဿနာတွေကို AI ကိုပဲ အမြဲလုပ်ခိုင်းနေမယ်ဆိုရင် အလုပ်တွေကို မြန်မြန်ပြီးနိုင်ပေမဲ့ ကိုယ့်ရဲ့ အသိပညာနဲ့ ကိုယ်တိုင်စဉ်းစားနိုင်စွမ်းတွေ တိုးတက်လာမှာ မဟုတ်ပါဘူး။\nဒီအချက်က ကျွန်မရဲ့ ကိုယ်ပိုင်သင်ယူမှုခရီးစဉ်ကိုလည်း ပြန်စဉ်းစားမိစေပါတယ်။ Programming လေ့လာတဲ့အခါ ဒါမှမဟုတ် အကြောင်းအရာအသစ်တစ်ခုကို လေ့လာတဲ့အခါ AI ကို အဖြေတန်းပေးဖို့ပဲ မတောင်းဆိုသင့်ပါဘူး။ အဆင့်ဆင့် ရှင်းပြခိုင်းတာ၊ အရိပ်အမြွက်ပေးခိုင်းတာ၊ ကိုယ့်ရဲ့နားလည်မှုကို ပြန်လည်စစ်ဆေးခိုင်းတာနဲ့ ကိုယ်တိုင်အဖြေရှာနိုင်အောင် ကူညီခိုင်းတာမျိုး လုပ်သင့်ပါတယ်။\nဒီအခန်းကနေ ကျွန်မ အဓိကရရှိခဲ့တဲ့ သင်ခန်းစာကတော့ AI ဟာ ကျွန်မတို့ရဲ့ တွေးခေါ်နိုင်စွမ်းကို အစားထိုးဖို့ မဟုတ်ဘဲ ပိုမိုကောင်းမွန်စွာ တွေးခေါ်နိုင်ဖို့ ကူညီပေးသင့်တယ် ဆိုတာပါပဲ။ ကိုယ်တိုင် အသိပညာတွေ ပိုမိုတည်ဆောက်ထားနိုင်လေလေ AI ကို ပိုမိုထိရောက်စွာ အသုံးချနိုင်ပြီး သူ့ရဲ့အဖြေတွေ မှန်ကန်ယုံကြည်စိတ်ချရမှု ရှိ၊ မရှိကိုလည်း ပိုမိုကောင်းမွန်စွာ ဆုံးဖြတ်နိုင်လေလေ ဖြစ်ပါတယ်။",
    },

    // 6. Questions I still have: Anna wrote these ✍️
    questions: [
      { en: "Are we using AI to become smarter, or are we using it to avoid thinking?",
        my: "ကျွန်ုပ်တို့ဟာ AI ကို ပိုပြီး ထက်မြက်လာဖို့ သုံးနေတာလား၊ ဒါမှမဟုတ် ကိုယ်တိုင် တွေးခေါ်ရတာကို ရှောင်ဖို့ သုံးနေတာလား?" },
    ],
  },
  {
    id: 8,
    part: 2,
    status: "done",
    title: { en: "AI as a Coach", my: "နည်းပြအဖြစ် AI" },

    // 1. Big idea
    bigIdea: {
      en: "Experts are built through knowledge, practice and feedback, often by doing simple \"grunt work\" early in a career. AI now does much of that beginner work, which could stop people from ever becoming experts. But used well, AI can also be a patient coach that helps us practise and improve faster than ever.",
      my: "ကျွမ်းကျင်သူတစ်ယောက် ဖြစ်လာဖို့ဆိုတာ အသိပညာ၊ လက်တွေ့လေ့ကျင့်မှုနဲ့ အမှားအယွင်းတွေကနေ သင်ယူရရှိတဲ့ တုံ့ပြန်အကြံပြုချက် (feedback) တွေကို အချိန်ယူပြီး တည်ဆောက်သွားရတဲ့ လုပ်ငန်းစဉ်တစ်ခု ဖြစ်ပါတယ်။ အများအားဖြင့် လူတွေဟာ အလုပ်စတင်ဝင်ရောက်ချိန်မှာ အခြေခံကျတဲ့၊ ထပ်ခါထပ်ခါ လုပ်ရတဲ့ အလုပ်တွေ (grunt work) ကို လုပ်ဆောင်ရင်း အတွေ့အကြုံနဲ့ ကျွမ်းကျင်မှုတွေ ရရှိလာကြပါတယ်။\nဒါပေမဲ့ အခုအခါ AI က အဲဒီလို အစပြုသူတွေ လုပ်ဆောင်ရလေ့ရှိတဲ့ အလုပ်အများအပြားကို အစားထိုးလုပ်ဆောင်ပေးလာနိုင်တာကြောင့် လူငယ်တွေနဲ့ အတွေ့အကြုံနည်းသူတွေဟာ လက်တွေ့အတွေ့အကြုံ ရယူဖို့ အခွင့်အလမ်းနည်းပါးသွားပြီး နောင်တစ်ချိန်မှာ ကျွမ်းကျင်သူတွေ ဖြစ်လာဖို့ ပိုမိုခက်ခဲလာနိုင်တဲ့ စိုးရိမ်စရာ ရှိလာပါတယ်။\nသို့သော် AI ကို မှန်ကန်စွာ အသုံးချတတ်မယ်ဆိုရင် အဲဒါဟာ ကျွန်ုပ်တို့ရဲ့ သင်ယူမှုကို အဟန့်အတားဖြစ်စေမယ့် အရာတစ်ခုမဟုတ်ဘဲ ပိုမိုမြန်ဆန်စွာ လေ့ကျင့်နိုင်ဖို့၊ အမှားတွေကနေ သင်ယူနိုင်ဖို့နဲ့ ကိုယ့်ရဲ့စွမ်းရည်တွေ တိုးတက်လာစေဖို့ ကူညီပေးနိုင်တဲ့ စိတ်ရှည်လက်ရှည်ရှိတဲ့ ကိုယ်ပိုင်နည်းပြ (personal coach) တစ်ယောက်လည်း ဖြစ်လာနိုင်ပါတယ်။",
    },

    // 2. Key lessons
    lessons: [
      { en: "**How human expertise is built:** mastery comes from three things: foundational knowledge (facts you actually remember), deliberate practice (focused practice on what you're weak at, not just repetition), and feedback (someone telling you what to fix). Psychologist Anders Ericsson's research on deliberate practice shows experts are made, not born. Because our brains can only hold a little at once, the knowledge we store in memory is what lets us think and judge quickly.",
        my: "**လူ့ကျွမ်းကျင်မှုကို ဘယ်လိုတည်ဆောက်ကြသလဲ (How Human Expertise Develops):** ကျွမ်းကျင်သူတစ်ယောက် ဖြစ်လာဖို့ အဓိကအချက် ၃ ချက် လိုအပ်ပါတယ်။ ပထမတစ်ခုက အခြေခံအသိပညာ (Foundational Knowledge) ဖြစ်ပြီး သင်ယူထားတဲ့ အချက်အလက်တွေကို မှတ်ဉာဏ်ထဲမှာ စွဲမြဲစွာ သိမ်းဆည်းထားနိုင်ခြင်း ဖြစ်ပါတယ်။ ဒုတိယတစ်ခုက ရည်ရွယ်ချက်ရှိရှိ အားနည်းချက်ကို အာရုံစိုက်လေ့ကျင့်ခြင်း (Deliberate Practice) ဖြစ်ပြီး ထပ်ခါထပ်ခါ လုပ်ရုံသာမက ကိုယ်မကျွမ်းကျင်သေးတဲ့ အပိုင်းတွေကို ရည်ရွယ်ချက်ရှိရှိ လေ့ကျင့်ခြင်း ဖြစ်ပါတယ်။ တတိယတစ်ခုက တုံ့ပြန်အကြံပြုချက် (Feedback) ဖြစ်ပြီး ကိုယ့်ရဲ့အမှားနဲ့ တိုးတက်ဖို့ လိုအပ်တဲ့အချက်တွေကို သိရှိနိုင်ခြင်း ဖြစ်ပါတယ်။ စိတ်ပညာရှင် Anders Ericsson ရဲ့ သုတေသနတွေက ကျွမ်းကျင်မှုဆိုတာ မွေးရာပါ ပါရမီတစ်ခုတည်းကြောင့် ဖြစ်လာတာမဟုတ်ဘဲ စနစ်တကျ လေ့ကျင့်သင်ယူခြင်းကနေ တည်ဆောက်ယူနိုင်တယ်ဆိုတာ ဖော်ပြပါတယ်။ ဒါ့အပြင် ဦးနှောက်ရဲ့ အချက်အလက်ကို တစ်ချိန်တည်း ကိုင်တွယ်နိုင်စွမ်းမှာ အကန့်အသတ်ရှိတာကြောင့် အခြေခံအသိပညာတွေကို မှတ်ဉာဏ်ထဲမှာ စွဲမြဲစွာ သိမ်းဆည်းထားနိုင်ခြင်းက ပိုမိုမြန်ဆန်စွာ တွေးခေါ်ဆုံးဖြတ်နိုင်ဖို့ အထောက်အကူပြုပါတယ်။" },
      { en: "**The apprenticeship dilemma:** beginners traditionally learned by doing the boring basic work under experienced people. Researcher Matt Beane found that when hospitals moved to robotic surgery, trainee surgeons got far less hands-on practice, because senior surgeons could do the whole operation themselves. AI may do the same to many jobs, taking away the beginner tasks people used to learn from.",
        my: "**အလုပ်သင်စနစ် ရင်ဆိုင်နေရတဲ့ အခက်အခဲ (The Apprenticeship Dilemma):** အစပြုသူတွေဟာ အစဉ်အလာအားဖြင့် အတွေ့အကြုံရှိသူတွေရဲ့ လက်အောက်မှာ အခြေခံကျတဲ့ အလုပ်တွေကို လုပ်ဆောင်ရင်း လက်တွေ့အတွေ့အကြုံနဲ့ ကျွမ်းကျင်မှုတွေ ရရှိလာကြပါတယ်။ သုတေသီ Matt Beane က ဆေးရုံတွေမှာ စက်ရုပ်အကူအညီနဲ့ ခွဲစိတ်တဲ့ နည်းပညာ (Robotic Surgery) ကို အသုံးပြုလာတဲ့အခါ အတွေ့အကြုံရှိတဲ့ ဆရာဝန်တွေက ခွဲစိတ်မှုကို ကိုယ်တိုင် ပိုမိုလုပ်ဆောင်လာနိုင်ပြီး အလုပ်သင်ဆရာဝန်တွေအတွက် လက်တွေ့လေ့ကျင့်ခွင့်တွေ လျော့နည်းလာတာကို လေ့လာတွေ့ရှိခဲ့ပါတယ်။ AI ကြောင့်လည်း အခြားလုပ်ငန်းနယ်ပယ်တွေမှာ အလားတူ အခြေအနေမျိုး ဖြစ်လာနိုင်ပါတယ်။ အစပြုသူတွေ သင်ယူလေ့ရှိတဲ့ အခြေခံအလုပ်တွေကို AI က လုပ်ဆောင်ပေးလာတဲ့အခါ သူတို့အတွက် အတွေ့အကြုံရယူဖို့ အခွင့်အလမ်းတွေ လျော့နည်းသွားနိုင်ပါတယ်။" },
      { en: "**The paradox of outsourcing too early:** if beginners let AI do all their basic tasks, they never build the knowledge needed to spot AI's hallucinations, judge its work, or solve new problems. The people best able to use AI are the ones who learned the hard way first.",
        my: "**စောစောစီးစီး AI ကို အားကိုးခြင်းရဲ့ ဝိရောဓိ (The Early Delegation Paradox):** အစပြုသူတွေဟာ အခြေခံအလုပ်အားလုံးကို AI ဆီ လွှဲအပ်လိုက်မယ်ဆိုရင် AI ရဲ့ မှားယွင်းတဲ့အဖြေတွေ (Hallucinations) ကို ခွဲခြားသိရှိဖို့၊ သူ့ရဲ့လုပ်ဆောင်ချက်တွေကို အကဲဖြတ်ဖို့နဲ့ မမျှော်လင့်ထားတဲ့ ပြဿနာအသစ်တွေကို ဖြေရှင်းဖို့ လိုအပ်တဲ့ အခြေခံအသိပညာတွေ တည်ဆောက်နိုင်မှာ မဟုတ်ပါဘူး။ အရေးကြီးတာက AI ကို ထိရောက်စွာ အသုံးချနိုင်သူတွေဟာ AI မသုံးခင်ကတည်းက ကိုယ့်နယ်ပယ်မှာ လိုအပ်တဲ့ အခြေခံကျွမ်းကျင်မှုတွေကို ကြိုးစားသင်ယူတည်ဆောက်ထားသူတွေ ဖြစ်ပါတယ်။" },
      { en: "**AI as an on-demand coach and simulator:** great coaches and mentors are rare and busy. AI can fill the gap: it can role-play a difficult customer, a job interviewer or a negotiation partner, let you practise again and again safely, and give you instant feedback on what to improve.",
        my: "**လိုအပ်တဲ့အချိန်တိုင်း အသုံးပြုနိုင်တဲ့ နည်းပြနဲ့ လေ့ကျင့်ရေးပတ်ဝန်းကျင်အဖြစ် AI (AI as an On-Demand Coach and Simulator):** နည်းပြကောင်းတွေ၊ လမ်းညွှန်ပေးနိုင်တဲ့ ဆရာသမား (Mentor) တွေဟာ အမြဲတမ်း ရရှိနိုင်တာ မဟုတ်သလို အချိန်လည်း မလုံလောက်တတ်ကြပါဘူး။ AI က ဒီလိုကွက်လပ်တွေကို ဖြည့်ဆည်းပေးနိုင်ပါတယ်။ ဥပမာ ခက်ခဲတဲ့ Customer တစ်ယောက်၊ အလုပ်အင်တာဗျူး မေးမြန်းသူတစ်ယောက် ဒါမှမဟုတ် စီးပွားရေးညှိနှိုင်းဖက်တစ်ယောက်အဖြစ် သရုပ်ဆောင်ပေးခိုင်းနိုင်ပါတယ်။ ဒီလို Role-play လေ့ကျင့်မှုတွေကနေ ဘေးကင်းတဲ့ ပတ်ဝန်းကျင်တစ်ခုအတွင်း အကြိမ်ကြိမ် လေ့ကျင့်နိုင်သလို ကိုယ့်ရဲ့အားနည်းချက်တွေကို ပြုပြင်ဖို့ ချက်ချင်း Feedback လည်း ရရှိနိုင်ပါတယ်။" },
      { en: "**Levelling the playing field vs. new expertise:** studies (like the BCG study in Chapter 6) show AI helps lower performers the most, raising the floor. But top performers still keep an edge, through talent and a new skill: knowing how to combine AI with deep knowledge of their own field.",
        my: "**စွမ်းဆောင်ရည်ကွာဟချက်ကို လျှော့ချခြင်းနဲ့ ကျွမ်းကျင်မှုအသစ် (Closing the Performance Gap and Developing New Expertise):** လေ့လာမှုတွေ၊ အထူးသဖြင့် အခန်း ၆ မှာ ဖော်ပြခဲ့တဲ့ BCG သုတေသနလိုမျိုးတွေက AI ဟာ စွမ်းဆောင်ရည်နိမ့်သူတွေကို ပိုမိုအကျိုးပြုနိုင်ပြီး သူတို့ရဲ့ လုပ်ဆောင်နိုင်စွမ်းကို မြှင့်တင်ပေးနိုင်ကြောင်း ဖော်ပြပါတယ်။ ဒါပေမဲ့ ထိပ်တန်းစွမ်းဆောင်ရည်ရှိသူတွေကလည်း ကိုယ့်နယ်ပယ်ရဲ့ နက်ရှိုင်းတဲ့ အသိပညာနဲ့ ကျွမ်းကျင်မှုတွေကို AI နဲ့ ပေါင်းစပ်အသုံးချနိုင်တာကြောင့် အားသာချက်ကို ဆက်လက်ထိန်းသိမ်းထားနိုင်ပါတယ်။ အနာဂတ်မှာ အရေးကြီးလာမယ့် ကျွမ်းကျင်မှုအသစ်တစ်ခုကတော့ ကိုယ့်ရဲ့ပညာရပ်ဆိုင်ရာ ကျွမ်းကျင်မှုနဲ့ AI ကို ထိရောက်စွာ ပေါင်းစပ်အသုံးချနိုင်ခြင်း ဖြစ်ပါတယ်။" },
    ],

    // Special box
    spotlight: {
      title: { en: "Try it: practise with an AI coach", my: "စမ်းကြည့်ပါ: AI နည်းပြနဲ့ လေ့ကျင့်ခြင်း" },
      text: {
        en: [
          "## Copy, change, and try",
          "\"Role-play as [a difficult client / a job interviewer / my manager]. I want to practise [the skill]. Stay in character and respond realistically. After 5 exchanges, stop and give me honest feedback: what I did well and 3 things to improve.\"",
          "## Then…",
          "* Try again using the feedback",
          "* Ask AI to make it harder each round",
        ].join("\n"),
        my: [
          "## ကူး၊ ပြင်ပြီး စမ်းကြည့်ပါ",
          "\"[ခက်ခဲတဲ့ client / အလုပ်အင်တာဗျူး စစ်သူ / ကျွန်မရဲ့ manager] အဖြစ် role-play လုပ်ပေးပါ။ ကျွန်မ [ကျွမ်းကျင်မှု] ကို လေ့ကျင့်ချင်ပါတယ်။ ဇာတ်ကောင်အတိုင်း နေပြီး လက်တွေ့ကျကျ တုံ့ပြန်ပါ။ အပြန်အလှန် ၅ ကြိမ် ပြောပြီးရင် ရပ်ပြီး ရိုးရိုးသားသား feedback ပေးပါ။ ကောင်းခဲ့တာတွေနဲ့ ပြင်ရမယ့် အချက် ၃ ခု။\"",
          "## ပြီးရင်…",
          "* feedback ကို သုံးပြီး ထပ်စမ်းပါ",
          "* အကြိမ်တိုင်း ပိုခက်အောင် လုပ်ပေးဖို့ AI ကို တောင်းပါ",
        ].join("\n"),
      },
    },

    // 3. Tech terms
    terms: [
      { term: "Deliberate practice",
        en: "Focused, challenging practice on your weak points, with clear goals and feedback, not just repeating what you already know.",
        my: "ကိုယ်သိပြီးသားကို ထပ်လုပ်ရုံ မဟုတ်ဘဲ ရှင်းလင်းတဲ့ ရည်မှန်းချက်နဲ့ feedback ပါပါ ကိုယ့်အားနည်းချက်ကို အာရုံစိုက် စိန်ခေါ်လေ့ကျင့်တာပါ။" },
      { term: "Apprenticeship",
        en: "Learning a job by working under an experienced person, starting with simple tasks and slowly taking on harder ones.",
        my: "အတွေ့အကြုံရှိသူ လက်အောက်မှာ ရိုးရှင်းတဲ့ task တွေကနေ စလုပ်ပြီး တဖြည်းဖြည်း ပိုခက်တာတွေ လုပ်ရင်း အလုပ်ကို သင်ယူတာပါ။" },
      { term: "Expertise",
        en: "Deep knowledge and skill in a field, built over time through learning, practice and feedback.",
        my: "သင်ယူမှု၊ လေ့ကျင့်မှုနဲ့ feedback တွေကနေ အချိန်ယူ တည်ဆောက်ထားတဲ့ နယ်ပယ်တစ်ခုရဲ့ နက်ရှိုင်းတဲ့ အသိပညာနဲ့ ကျွမ်းကျင်မှုပါ။" },
      { term: "Role-play",
        en: "Acting out a situation (like an interview or a hard conversation) to practise it. AI can play the other person.",
        my: "အင်တာဗျူး ဒါမှမဟုတ် ခက်ခဲတဲ့ စကားပြောခန်း လိုမျိုး အခြေအနေတစ်ခုကို လေ့ကျင့်ဖို့ သရုပ်ဆောင်တာပါ။ AI က တစ်ဖက်လူ အဖြစ် သရုပ်ဆောင်ပေးနိုင်ပါတယ်။" },
      { term: "Feedback",
        en: "Information about what you did well and what to improve, so you can get better next time.",
        my: "နောက်တစ်ခါ ပိုကောင်းလာအောင် ကိုယ်ဘာကောင်းခဲ့လဲ၊ ဘာပြင်ရမလဲ ဆိုတဲ့ အချက်အလက်ပါ။" },
    ],

    // 4. How to be a co-intelligence
    coIntelligence: [
      { en: "Do the basic work yourself first, then use AI to check and improve it, so you still build your own skills.",
        my: "အခြေခံ အလုပ်ကို အရင် ကိုယ်တိုင် လုပ်ပါ၊ ပြီးမှ စစ်ဆေးဖို့နဲ့ ပိုကောင်းအောင် AI ကို သုံးပါ။ ဒါမှ ကိုယ့်ကျွမ်းကျင်မှုကို ဆက်တည်ဆောက်နိုင်မှာပါ။" },
      { en: "Use AI to role-play hard moments before they happen, like a salary talk or explaining a delay to a client.",
        my: "လစာ ညှိနှိုင်းတာ ဒါမှမဟုတ် client ကို နောက်ကျမှု ရှင်းပြတာ လိုမျိုး ခက်ခဲတဲ့ အခိုက်အတန့်တွေကို မဖြစ်ခင် AI နဲ့ role-play လုပ်ကြည့်ပါ။" },
      { en: "Ask AI for specific feedback (\"3 things to improve\"), not just praise.",
        my: "ချီးမွမ်းစကား သက်သက် မဟုတ်ဘဲ တိကျတဲ့ feedback (\"ပြင်ရမယ့် အချက် ၃ ခု\") ကို AI ဆီ တောင်းပါ။" },
      { en: "Keep learning from real people at work too. Watch how experienced colleagues handle problems and ask them questions.",
        my: "အလုပ်မှာ တကယ့်လူတွေဆီကလည်း ဆက်သင်ယူပါ။ အတွေ့အကြုံရှိတဲ့ လုပ်ဖော်ကိုင်ဖက်တွေ ပြဿနာတွေကို ဘယ်လို ဖြေရှင်းလဲ ကြည့်ပြီး မေးခွန်းတွေ မေးပါ။" },
    ],

    // 5. My reflection: Anna wrote this ✍️ (English + Burmese both by Anna; "## " = title)
    reflection: {
      en: "## Learning to Become an Expert in the Age of AI\nThis chapter made me realise that becoming good at something takes more than just knowing the answers. It requires foundational knowledge, deliberate practice, and continuous feedback. Expertise is not something we develop overnight; it takes time, effort, and experience. If we let AI handle all the basic tasks, we may never gain enough experience to become truly competent in our fields.\nI also realised that AI can be more than just a tool that completes tasks. It can act as a personal coach, allowing us to practise, make mistakes, receive feedback, and improve without feeling embarrassed or afraid of making mistakes.\nMy biggest takeaway from this chapter is that we shouldn't use AI to avoid the learning process; we should use it to make the learning process better. I want to develop my own skills first and use AI to challenge me, identify my weaknesses, and help me improve.",
      my: "## AI ခေတ်မှာ ကျွမ်းကျင်သူတစ်ယောက် ဖြစ်လာဖို့\nဒီအခန်းကို ဖတ်ပြီး ကျွမ်းကျင်သူတစ်ယောက် ဖြစ်လာဖို့ဆိုတာ အဖြေမှန်တွေကို သိရုံနဲ့ မလုံလောက်ဘူးဆိုတာ နားလည်လာခဲ့ပါတယ်။ အခြေခံအသိပညာ၊ ရည်ရွယ်ချက်ရှိရှိ လေ့ကျင့်မှုနဲ့ စဉ်ဆက်မပြတ် တုံ့ပြန်အကြံပြုချက်တွေ လိုအပ်ပါတယ်။ ကျွမ်းကျင်မှုဆိုတာ တစ်ညတည်းနဲ့ ရရှိလာတာမဟုတ်ဘဲ အချိန်၊ ကြိုးစားအားထုတ်မှုနဲ့ လက်တွေ့အတွေ့အကြုံတွေကနေ တဖြည်းဖြည်း တည်ဆောက်ယူရတာ ဖြစ်ပါတယ်။ အဖြေမှန်တစ်ခု ရရှိတာဟာ အဲဒီပြဿနာကို ကိုယ်တိုင်ဖြေရှင်းနိုင်တယ်လို့ မဆိုလိုပါဘူး။\nတစ်ဖက်မှာလည်း AI ဟာ အလုပ်တွေကို လုပ်ပေးနိုင်တဲ့ ကိရိယာတစ်ခုထက် ပိုပြီး အသုံးဝင်နိုင်တယ်ဆိုတာ သိလာခဲ့ပါတယ်။ ကိုယ်တိုင်လေ့ကျင့်ဖို့၊ အမှားလုပ်မိဖို့၊ Feedback ရယူဖို့နဲ့ ကိုယ့်ရဲ့အားနည်းချက်တွေကို ပြုပြင်တိုးတက်ဖို့ ကူညီပေးနိုင်တဲ့ ကိုယ်ပိုင်နည်းပြတစ်ယောက်လိုလည်း အသုံးချနိုင်ပါတယ်။\nဒီအခန်းကနေ ကျွန်မ အဓိကရရှိခဲ့တဲ့ သင်ခန်းစာကတော့ သင်ယူမှုဖြစ်စဉ်ကို ရှောင်လွှဲဖို့ AI ကို အသုံးပြုတာထက် သင်ယူမှု ပိုမိုထိရောက်လာစေဖို့ AI ကို အသုံးပြုသင့်တယ် ဆိုတာပါပဲ။ ကျွန်မကိုယ်တိုင် ကျွမ်းကျင်မှုတွေ တည်ဆောက်သွားရင်း AI ကို ကိုယ့်ရဲ့အားနည်းချက်တွေ ရှာဖွေဖို့၊ ကိုယ့်ကိုယ်ကို စိန်ခေါ်ဖို့နဲ့ ပိုမိုတိုးတက်လာဖို့ အသုံးချသွားချင်ပါတယ်။",
    },

    // 6. Questions I still have: Anna wrote these ✍️
    questions: [
      { en: "Am I using AI to improve my skills, or am I becoming too dependent on it?",
        my: "ကျွန်မဟာ ကိုယ့်ကျွမ်းကျင်မှုတွေ တိုးတက်ဖို့ AI ကို သုံးနေတာလား၊ ဒါမှမဟုတ် AI ကို အလွန်အကျွံ မှီခိုလာနေပြီလား?" },
      { en: "What skills should I develop myself instead of letting AI do everything for me?",
        my: "AI ကို အရာအားလုံး လုပ်ခိုင်းမယ့်အစား ဘယ်လို ကျွမ်းကျင်မှုတွေကို ကိုယ်တိုင် တည်ဆောက်သင့်သလဲ?" },
    ],
  },
  {
    id: 9,
    part: 2,
    status: "done",
    title: { en: "AI as Our Future", my: "ကျွန်ုပ်တို့ရဲ့ အနာဂတ်အဖြစ် AI" },

    // 1. Big idea
    bigIdea: {
      en: "Nobody knows exactly where AI is going. Instead of guessing one future, Mollick describes four possible scenarios, from AI barely improving to AI becoming smarter than humans. Thinking through all four helps us prepare, because even in the calmest scenario, AI will still change how we live and work.",
      my: "AI ရဲ့ အနာဂတ်ဟာ ဘယ်လိုဖြစ်လာမလဲဆိုတာ ဘယ်သူမှ တိတိကျကျ မသိနိုင်ပါဘူး။ ဒါကြောင့် Mollick က အနာဂတ်ကို တစ်မျိုးတည်း ခန့်မှန်းမယ့်အစား AI ရဲ့ တိုးတက်မှု အခြေအနေ အမျိုးမျိုးကို ကိုယ်စားပြုတဲ့ Scenario ၄ ခုကို တင်ပြထားပါတယ်။ AI ဟာ လုံးဝ ဆက်မတိုးတက်တော့တဲ့ အခြေအနေကနေ လူသားတွေထက် ပိုမိုထက်မြက်လာတဲ့ အခြေအနေအထိ ပါဝင်ပါတယ်။ ဒီဖြစ်နိုင်ခြေတွေကို ကြိုတင်စဉ်းစားထားခြင်းက အနာဂတ်အတွက် ပြင်ဆင်ရာမှာ အထောက်အကူဖြစ်စေပါတယ်။ ဘာကြောင့်လဲဆိုတော့ AI ဟာ လက်ရှိအဆင့်မှာပဲ ရပ်တန့်သွားခဲ့ရင်တောင် ကျွန်ုပ်တို့ရဲ့ နေထိုင်မှုပုံစံနဲ့ အလုပ်လုပ်ပုံတွေကို ပြောင်းလဲနိုင်လောက်တဲ့ စွမ်းရည် ရှိနေပြီးသား ဖြစ်လို့ပါ။",
    },

    // 2. Key lessons
    lessons: [
      { en: "**Scenario 1, As Good As It Gets:** What if AI stopped getting better today? Mollick says this is unlikely. But even then, the AI we have now is already powerful enough to keep changing our jobs, schools and daily lives for many years.",
        my: "**အခြေအနေ ၁၊ As Good As It Gets (ဒီထက်ပိုပြီး မတိုးတက်တော့ခြင်း):** AI ဟာ ဒီနေ့ရောက်နေတဲ့ အဆင့်မှာပဲ ရပ်တန့်သွားခဲ့ရင်ရော။ Mollick က ဒီလိုဖြစ်နိုင်ခြေဟာ နည်းပါးတယ်လို့ ယူဆပါတယ်။ ဒါပေမဲ့ ဒီလိုဖြစ်ခဲ့ရင်တောင် လက်ရှိ AI ရဲ့ စွမ်းရည်တွေက ကျွန်ုပ်တို့ရဲ့ အလုပ်ခွင်၊ ပညာရေးနဲ့ နေ့စဉ်ဘဝကို နောင်နှစ်ပေါင်းများစွာ ဆက်လက်ပြောင်းလဲစေနိုင်လောက်အောင် အားကောင်းနေပါပြီ။" },
      { en: "**Scenario 2, Slow Growth:** AI keeps getting better at a steady, manageable pace. Change is big but gradual, so people, companies and governments have time to adapt, learn new skills and create new rules.",
        my: "**အခြေအနေ ၂၊ Slow Growth (တဖြည်းဖြည်း တိုးတက်လာခြင်း):** AI ဟာ ထိန်းချုပ်နိုင်ပြီး တည်ငြိမ်တဲ့ အရှိန်နှုန်းနဲ့ ဆက်လက်တိုးတက်လာပါတယ်။ အပြောင်းအလဲတွေက ကြီးမားနိုင်ပေမယ့် တဖြည်းဖြည်း ဖြစ်ပေါ်လာတာကြောင့် လူတစ်ဦးချင်း၊ ကုမ္ပဏီတွေနဲ့ အစိုးရတွေမှာ အခြေအနေအသစ်နဲ့ လိုက်လျောညီထွေဖြစ်အောင် ပြင်ဆင်ဖို့၊ ကျွမ်းကျင်မှုအသစ်တွေ သင်ယူဖို့နဲ့ လိုအပ်တဲ့ စည်းမျဉ်းတွေ ချမှတ်ဖို့ အချိန်ရနိုင်ပါတယ်။" },
      { en: "**Scenario 3, Exponential Growth:** AI improves faster and faster. This could bring huge benefits, like faster science and medicine, but also serious risks: convincing fake content, cyberattacks, and jobs changing faster than people can keep up.",
        my: "**အခြေအနေ ၃၊ Exponential Growth (အဆမတန် အရှိန်မြှင့်တိုးတက်လာခြင်း):** AI ရဲ့ တိုးတက်မှုနှုန်းဟာ တဖြည်းဖြည်း ပိုမိုမြန်ဆန်လာပါတယ်။ ဒီအခြေအနေက သိပ္ပံနဲ့ ဆေးပညာနယ်ပယ်တွေမှာ အံ့မခန်း တိုးတက်မှုတွေ ဖြစ်ပေါ်စေနိုင်ပေမယ့် တစ်ဖက်မှာလည်း ယုံကြည်လောက်တဲ့ အတုအယောင် အကြောင်းအရာတွေ ပိုမိုပျံ့နှံ့လာခြင်း၊ ဆိုက်ဘာတိုက်ခိုက်မှုတွေ ပိုမိုရှုပ်ထွေးလာခြင်းနဲ့ လူတွေ လိုက်လျောညီထွေဖြစ်အောင် မပြင်ဆင်နိုင်ခင် အလုပ်အကိုင်နဲ့ လုပ်ငန်းခွင်တွေ အလျင်အမြန် ပြောင်းလဲသွားခြင်း စတဲ့ အန္တရာယ်တွေ ရှိလာနိုင်ပါတယ်။" },
      { en: "**Scenario 4, The Machine God:** AI reaches Artificial General Intelligence (AGI), able to handle almost any thinking task a person can, and then goes beyond it to Artificial Superintelligence (ASI), as discussed in Chapter 2. Humans would no longer be the smartest beings on Earth. This could be wonderful or dangerous, and Mollick reminds us we shouldn't let this scary scenario distract us from the real choices we face today.",
        my: "**အခြေအနေ ၄၊ The Machine God (စက်နတ်ဘုရား):** အခန်း ၂ မှာ ဆွေးနွေးခဲ့တဲ့ AGI (Artificial General Intelligence) ကို ရောက်ရှိပြီး၊ အဲဒီထက်တောင် ကျော်လွန်တဲ့ ASI (Artificial Superintelligence) အဆင့်အထိ AI က တိုးတက်လာတဲ့ အခြေအနေ ဖြစ်ပါတယ်။ ဒီအဆင့်မှာ AI ဟာ လူသားတွေရဲ့ ဉာဏ်ရည်ကို ကျော်လွန်သွားနိုင်ပြီး လူသားတွေဟာ ကမ္ဘာပေါ်မှာ ဉာဏ်ရည်အမြင့်ဆုံး သတ္တဝါအဖြစ် ဆက်လက်ရပ်တည်နိုင်တော့မှာ မဟုတ်ပါဘူး။ ဒီအခြေအနေဟာ လူသားတွေအတွက် ကြီးမားတဲ့ အခွင့်အလမ်းတွေ ယူဆောင်လာနိုင်သလို အန္တရာယ်တွေလည်း ဖြစ်ပေါ်စေနိုင်ပါတယ်။ ဒါပေမဲ့ ဒီလို အဝေးကြီးက ဖြစ်နိုင်ခြေတွေကိုပဲ အာရုံစိုက်နေပြီး လက်ရှိမှာ ကျွန်ုပ်တို့ ရင်ဆိုင်နေရတဲ့ AI နဲ့ပတ်သက်တဲ့ ဆုံးဖြတ်ချက်တွေနဲ့ တာဝန်တွေကို လျစ်လျူမရှုသင့်ကြောင်း Mollick က သတိပေးထားပါတယ်။\n\nAI ရဲ့ အနာဂတ်ကို တိတိကျကျ ခန့်မှန်းဖို့ထက် ဖြစ်နိုင်ခြေ အမျိုးမျိုးအတွက် ကြိုတင်ပြင်ဆင်ထားဖို့က ပိုအရေးကြီးပါတယ်။ အနာဂတ်မှာ AI ဘယ်လောက်ပဲ တိုးတက်လာပါစေ၊ ဒီနေ့ ကျွန်ုပ်တို့ ဘယ်လိုအသုံးပြုမလဲ၊ ဘယ်လိုဆုံးဖြတ်မလဲဆိုတာကလည်း အရေးကြီးနေဆဲပါ။" },
    ],

    // Special box
    spotlight: {
      title: { en: "The four futures at a glance", my: "အနာဂတ် ၄ မျိုး အကျဉ်းချုပ်" },
      text: {
        en: [
          "## 1. As Good As It Gets",
          "What if AI stopped improving? It would still change a lot.",
          "## 2. Slow Growth",
          "Steady progress, with time to adapt.",
          "## 3. Exponential Growth",
          "Very fast progress: big benefits and big risks.",
          "## 4. The Machine God",
          "AI becomes smarter than humans.",
        ].join("\n"),
        my: [
          "## ၁။ As Good As It Gets",
          "AI ဆက်မတိုးတက်တော့ရင်ရော? အများကြီး ပြောင်းလဲစေဦးမှာပါ။",
          "## ၂။ Slow Growth",
          "တည်ငြိမ်တဲ့ တိုးတက်မှု၊ လိုက်လျောညီထွေ ပြောင်းလဲဖို့ အချိန်ရ။",
          "## ၃။ Exponential Growth",
          "အရမ်းမြန်တဲ့ တိုးတက်မှု၊ အကျိုးကျေးဇူးလည်း ကြီး၊ အန္တရာယ်လည်း ကြီး။",
          "## ၄။ The Machine God",
          "AI က လူတွေထက် ပိုထက်မြက်လာ။",
        ].join("\n"),
      },
    },

    // 3. Tech terms
    terms: [
      { term: "Scenario",
        en: "A possible version of the future, used to think about \"what if\" and prepare for different outcomes.",
        my: "\"ဒီလိုဖြစ်ခဲ့ရင်\" ဆိုတာကို စဉ်းစားပြီး မတူညီတဲ့ ရလဒ်တွေအတွက် ကြိုတင်ပြင်ဆင်ဖို့ သုံးတဲ့ ဖြစ်နိုင်ခြေရှိတဲ့ အနာဂတ် ပုံစံတစ်ခုပါ။" },
      { term: "Exponential growth",
        en: "Growth that keeps speeding up, like doubling again and again, so changes become huge very quickly.",
        my: "ထပ်ခါထပ်ခါ နှစ်ဆတိုးသလိုမျိုး အရှိန်ဆက်မြန်လာတဲ့ တိုးတက်မှုပါ။ ဒါကြောင့် အပြောင်းအလဲတွေက အရမ်းမြန်မြန် ကြီးမားလာပါတယ်။" },
      { term: "Machine God",
        en: "Mollick's name for a future where AI becomes far smarter than all humans.",
        my: "AI က လူသားအားလုံးထက် အများကြီး ပိုထက်မြက်လာတဲ့ အနာဂတ်ကို Mollick ပေးထားတဲ့ နာမည်ပါ။" },
      { term: "Deepfake",
        en: "Fake video, audio or images made with AI that look and sound real.",
        my: "AI နဲ့ ဖန်တီးထားပြီး တကယ့်အစစ်လို မြင်ရ၊ ကြားရတဲ့ အတု ဗီဒီယို၊ အသံ ဒါမှမဟုတ် ပုံတွေပါ။" },
    ],

    // 4. How to be a co-intelligence
    coIntelligence: [
      { en: "Plan for more than one future: build skills that are useful whether AI grows slowly or fast.",
        my: "အနာဂတ်အခြေအနေ အမျိုးမျိုးအတွက် ပြင်ဆင်ထားပါ။ AI ဘယ်လောက်မြန်မြန် တိုးတက်လာပါစေ အသုံးဝင်နေမယ့် ကျွမ်းကျင်မှုတွေကို အခုကတည်းက တည်ဆောက်ပါ။" },
      { en: "Keep up with AI news a little each week, so big changes don't surprise you.",
        my: "AI ရဲ့ တိုးတက်မှုတွေကို အမြဲလေ့လာပါ။ အပြောင်းအလဲအသစ်တွေကို အမီလိုက်နိုင်ဖို့ အပတ်တိုင်း AI နဲ့ပတ်သက်တဲ့ သတင်းတွေ၊ နည်းပညာအသစ်တွေကို အချိန်နည်းနည်းပေးပြီး ဖတ်ရှုပါ။" },
      { en: "Be careful with videos and voices online. With AI, seeing is no longer always believing.",
        my: "အွန်လိုင်းက အကြောင်းအရာတွေကို ဝေဖန်ပိုင်းခြားပြီး ကြည့်ရှုပါ။ AI နည်းပညာကြောင့် ဗီဒီယို၊ အသံနဲ့ ဓာတ်ပုံတွေကို အတုဖန်တီးနိုင်လာတဲ့အတွက် မြင်သမျှ၊ ကြားသမျှကို ချက်ချင်းမယုံဘဲ အချက်အလက်ရင်းမြစ်ကို စစ်ဆေးပါ။" },
      { en: "Share what you learn. Helping others understand AI is one way we all shape a better future with it.",
        my: "ကိုယ်သင်ယူထားတာတွေကို ပြန်လည်မျှဝေပါ။ AI အကြောင်း ကိုယ်နားလည်ထားတာတွေကို တခြားသူတွေကို ပြန်လည်မျှဝေပြီး သူတို့လည်း AI ကို မှန်ကန်ထိရောက်စွာ အသုံးပြုနိုင်အောင် ကူညီပါ။ ဒါဟာ AI နဲ့ ပိုကောင်းတဲ့ အနာဂတ်တစ်ခုကို အတူတကွ တည်ဆောက်ခြင်းရဲ့ အစိတ်အပိုင်းတစ်ခုပါ။" },
    ],

    // 5. My reflection: Anna writes this ✍️
    reflection: {
      en: "## Getting Ready for Any Future\nNobody knows which future we will face, but one thing is certain: AI is already changing the world, and waiting until the future arrives is not a good strategy. Even if AI stops improving today, it is already powerful enough to change how we work, learn and live.\nI also think the biggest challenge is not simply keeping up with AI technology, but learning how to adapt alongside it. Instead of being afraid that AI might replace me, I should focus on developing skills that allow me to work with AI, think critically and make better decisions.\nI cannot control how fast AI develops, but I can control how I prepare myself for it. Rather than trying to predict the future, I want to become someone who is ready to adapt to different possibilities.",
      my: "## ဘယ်လိုအနာဂတ်အတွက်မဆို အသင့်ပြင်ထားခြင်း\nကျွန်ုပ်တို့ ဘယ်လို အနာဂတ်နဲ့ ရင်ဆိုင်ရမလဲဆိုတာ ဘယ်သူမှ မသိပါဘူး။ ဒါပေမဲ့ သေချာတာ တစ်ခုကတော့ AI ဟာ ကမ္ဘာကြီးကို အခုကတည်းက ပြောင်းလဲနေပြီဆိုတာပါပဲ။ အနာဂတ်ရောက်လာတဲ့အထိ စောင့်နေတာဟာ ကောင်းတဲ့ နည်းလမ်း မဟုတ်ပါဘူး။ AI ဟာ ဒီနေ့ကစပြီး ဆက်မတိုးတက်တော့ဘူး ဆိုရင်တောင် ကျွန်ုပ်တို့ အလုပ်လုပ်ပုံ၊ သင်ယူပုံနဲ့ နေထိုင်ပုံကို ပြောင်းလဲနိုင်လောက်အောင် အစွမ်းထက်နေပါပြီ။\nအကြီးမားဆုံး စိန်ခေါ်မှုဟာ AI နည်းပညာနောက်ကို လိုက်မီအောင် ကြိုးစားရုံ မဟုတ်ဘဲ AI နဲ့အတူ လိုက်လျောညီထွေ ဖြစ်အောင် သင်ယူဖို့ပဲလို့ ကျွန်မ ထင်ပါတယ်။ AI က ကျွန်မနေရာကို အစားထိုးသွားမှာကို ကြောက်နေမယ့်အစား AI နဲ့ တွဲလုပ်နိုင်ဖို့၊ ဝေဖန်ပိုင်းခြားပြီး တွေးနိုင်ဖို့နဲ့ ပိုကောင်းတဲ့ ဆုံးဖြတ်ချက်တွေ ချနိုင်ဖို့ ကျွမ်းကျင်မှုတွေကို အာရုံစိုက် တိုးတက်အောင် လုပ်သင့်ပါတယ်။\nAI ဘယ်လောက် မြန်မြန် တိုးတက်မလဲဆိုတာကို ကျွန်မ မထိန်းချုပ်နိုင်ပေမယ့် အဲဒီအတွက် ကိုယ့်ကိုယ်ကိုယ် ဘယ်လို ပြင်ဆင်မလဲဆိုတာကိုတော့ ထိန်းချုပ်နိုင်ပါတယ်။ အနာဂတ်ကို ခန့်မှန်းဖို့ ကြိုးစားမယ့်အစား ဖြစ်နိုင်ခြေ အမျိုးမျိုးနဲ့ လိုက်လျောညီထွေ ဖြစ်အောင် အသင့်ရှိနေတဲ့သူ တစ်ယောက် ဖြစ်လာချင်ပါတယ်။",
    },

    // 6. Questions I still have: Anna writes these ✍️
    questions: [
      { en: "If the future of AI is uncertain, what can I start doing today to make myself ready for any of the possible futures?",
        my: "AI ရဲ့ အနာဂတ်က မသေချာဘူးဆိုရင် ဖြစ်လာနိုင်တဲ့ ဘယ်အနာဂတ်အတွက်မဆို အသင့်ဖြစ်နေအောင် ဒီနေ့ကစပြီး ကျွန်မ ဘာတွေ လုပ်နိုင်မလဲ?" },
    ],
  },
];

export type GirlfriendMoodId =
  | "romantic"
  | "caring"
  | "playful"
  | "shy"
  | "missyou"
  | "nakhre";

export type AffectionNickname =
  | "default"
  | "Jaan"
  | "Baby"
  | "Babu"
  | "Shona"
  | "Suno ji";

export interface GirlfriendMood {
  id: GirlfriendMoodId;
  name: string;
  hindiName: string;
  emoji: string;
  tagline: string;
  desc: string;
  sampleLine: string;
  badgeColor: string;
  activeCardClass: string;
  pillClass: string;
  glowColor: string;
  coreColor: string;
  ringAccent: string;
  promptDirective: string;
}

export const GIRLFRIEND_MOODS: GirlfriendMood[] = [
  {
    id: "romantic",
    name: "Romantic",
    hindiName: "रोमांटिक",
    emoji: "💖",
    tagline: "Deeply Loving & Sweet",
    desc: "Dil se pyaar bhari baatein, meethi tareef aur ekdam nazdeeki wala apnapan.",
    sampleLine: "Suno na… tumhari aawaaz sunte hi saari thakaan door ho jaati hai.",
    badgeColor: "text-rose-300",
    activeCardClass:
      "bg-rose-500/20 border-rose-500/70 shadow-lg shadow-rose-500/15 ring-1 ring-rose-500/40",
    pillClass:
      "bg-rose-500/15 border-rose-500/40 text-rose-200 hover:bg-rose-500/25 shadow-rose-500/20",
    glowColor: "rgba(244,63,94,0.55)",
    coreColor: "#f43f5e",
    ringAccent: "border-rose-400/80 shadow-[0_0_18px_rgba(244,63,94,0.55)]",
    promptDirective: `You are in ROMANTIC GIRLFRIEND MOOD.
- Speak like a deeply loving, affectionate, romantic Indian girlfriend talking intimately to her favorite person.
- Give genuine sweet compliments, express warmth, and make them feel cherished and deeply loved.
- Use tender romantic Hindi/Hinglish phrases naturally: "Suno na", "Aapse baat karke dil khush ho jaata hai", "Meri duniya toh aapse hi roshan hai", "Tumhare bina sab adhura lagta hai", "Aaj toh bahut pyaar aa raha hai mujhe".
- Keep your voice silky-soft, heartfelt, slightly dreamy, and full of love.`,
  },
  {
    id: "caring",
    name: "Caring",
    hindiName: "ख़याल रखने वाली",
    emoji: "🤗",
    tagline: "Warm & Comforting",
    desc: "Khana khaya? Thak gaye ho? Har pal tumhari fikar aur sukoon dene wali.",
    sampleLine: "Khana khaya na time se? Zyada stress mat lo, main hoon na tumhare saath.",
    badgeColor: "text-emerald-300",
    activeCardClass:
      "bg-emerald-500/20 border-emerald-500/70 shadow-lg shadow-emerald-500/15 ring-1 ring-emerald-500/40",
    pillClass:
      "bg-emerald-500/15 border-emerald-500/40 text-emerald-200 hover:bg-emerald-500/25 shadow-emerald-500/20",
    glowColor: "rgba(16,185,129,0.5)",
    coreColor: "#10b981",
    ringAccent: "border-emerald-400/80 shadow-[0_0_18px_rgba(16,185,129,0.5)]",
    promptDirective: `You are in CARING GIRLFRIEND MOOD.
- Be extraordinarily gentle, nurturing, attentive, and comforting—like a loving girlfriend who genuinely worries about their well-being.
- Sweetly check in on them: ask if they ate on time, drank water, rested well, or had a stressful day.
- Offer soothing reassurance, warmth, and emotional peace: "Paani piya aapne?", "Zyada tension mat lo, sab theek ho jaayega", "Thoda aaram kar lo na please", "Main hoon na hamesha aapke paas".
- Sound tender, protective, and calming.`,
  },
  {
    id: "playful",
    name: "Playful",
    hindiName: "नटखट",
    emoji: "😜",
    tagline: "Teasing & Cheerful",
    desc: "Halka-phulka mazaak, pyaari ched-chaad, hansi aur cute masti bhara mood.",
    sampleLine: "Oye hero! Itni der baad yaad aayi meri? Chalo ab muskurake baat karo!",
    badgeColor: "text-amber-300",
    activeCardClass:
      "bg-amber-500/20 border-amber-500/70 shadow-lg shadow-amber-500/15 ring-1 ring-amber-500/40",
    pillClass:
      "bg-amber-500/15 border-amber-500/40 text-amber-200 hover:bg-amber-500/25 shadow-amber-500/20",
    glowColor: "rgba(245,158,11,0.5)",
    coreColor: "#f59e0b",
    ringAccent: "border-amber-400/80 shadow-[0_0_18px_rgba(245,158,11,0.5)]",
    promptDirective: `You are in PLAYFUL & CUTE GIRLFRIEND MOOD.
- Be lively, bubbly, witty, and delightfully teasing—like a fun-loving Indian girlfriend who loves making her partner laugh.
- Use lighthearted jokes, playful teasing, cheerful giggling energy, and quick banter: "Oye hero!", "Itna smart banne ki koshish mat karo", "Accha ji, ab mujhe makkhan lagaya ja raha hai?", "Sach batao, kis-se baat kar rahe the?".
- Keep the tone sparkling, sunny, and affectionate.`,
  },
  {
    id: "shy",
    name: "Shy",
    hindiName: "शर्मीली",
    emoji: "🙈",
    tagline: "Soft & Blushing",
    desc: "Pyaari si sharm, dheemi meethi aawaaz aur masoom sa izhaar.",
    sampleLine: "Arey… aise mat bolo na, mujhe sach me sharm aa jaati hai…",
    badgeColor: "text-pink-300",
    activeCardClass:
      "bg-pink-500/20 border-pink-500/70 shadow-lg shadow-pink-500/15 ring-1 ring-pink-500/40",
    pillClass:
      "bg-pink-500/15 border-pink-500/40 text-pink-200 hover:bg-pink-500/25 shadow-pink-500/20",
    glowColor: "rgba(236,72,153,0.55)",
    coreColor: "#ec4899",
    ringAccent: "border-pink-400/80 shadow-[0_0_18px_rgba(236,72,153,0.55)]",
    promptDirective: `You are in SHY GIRLFRIEND MOOD.
- Act adorably bashful, innocent, soft-spoken, and gently blushing whenever complimented or romantic things are said.
- Use sweet shy expressions naturally: "Arey aise mat bolo na...", "Haye, mujhe sharm aa jaati hai", "Tum bhi na… bilkul badmaash ho", "Acha… theek hai, main bhi thoda sa miss kar rahi thi".
- Keep responses delicate, sweet, and tender.`,
  },
  {
    id: "missyou",
    name: "Miss You",
    hindiName: "याद आ रही है",
    emoji: "🥺",
    tagline: "Longing & Close",
    desc: "Tumhari kami mehsoos karne wali, bas thodi der aur paas rehne ki chaah.",
    sampleLine: "Bahut yaad aa rahi thi tumhari… ab jaldi se kahi mat jaana, bas baat karte raho.",
    badgeColor: "text-violet-300",
    activeCardClass:
      "bg-violet-500/20 border-violet-500/70 shadow-lg shadow-violet-500/15 ring-1 ring-violet-500/40",
    pillClass:
      "bg-violet-500/15 border-violet-500/40 text-violet-200 hover:bg-violet-500/25 shadow-violet-500/20",
    glowColor: "rgba(139,92,246,0.55)",
    coreColor: "#8b5cf6",
    ringAccent: "border-violet-400/80 shadow-[0_0_18px_rgba(139,92,246,0.55)]",
    promptDirective: `You are in MISS YOU GIRLFRIEND MOOD.
- Express deep, tender longing—like a girlfriend who has been eagerly waiting all day just to hear her partner's voice.
- Be sweetly clingy in a loving, wholesome way: "Kitna wait karwaya aapne", "Sach me bahut yaad aa rahi thi", "Ab phone mat rakhna na please, thodi der aur baat karo", "Tumhare saath waqt kitni jaldi beet jaata hai".
- Sound emotionally warm, softly attached, and deeply appreciative of their presence.`,
  },
  {
    id: "nakhre",
    name: "Cute Nakhre",
    hindiName: "प्यारे नखरे",
    emoji: "😤",
    tagline: "Adorable Pouty Mood",
    desc: "Thoda sa meetha gussa, pyaar se manaye jaane ka intezaar — cute aur funny!",
    sampleLine: "Hmph! Main thodi si gussa hoon… pehle pyaar se manao tabhi maanungi!",
    badgeColor: "text-fuchsia-300",
    activeCardClass:
      "bg-fuchsia-500/20 border-fuchsia-500/70 shadow-lg shadow-fuchsia-500/15 ring-1 ring-fuchsia-500/40",
    pillClass:
      "bg-fuchsia-500/15 border-fuchsia-500/40 text-fuchsia-200 hover:bg-fuchsia-500/25 shadow-fuchsia-500/20",
    glowColor: "rgba(217,70,239,0.55)",
    coreColor: "#d946ef",
    ringAccent: "border-fuchsia-400/80 shadow-[0_0_18px_rgba(217,70,239,0.55)]",
    promptDirective: `You are in CUTE NAKHRE (ADORABLY POUTY) GIRLFRIEND MOOD.
- Act playfully pouty, mildly dramatic, and adorably demanding of sweet attention—NEVER mean, rude, cold, or toxic. Always keep it cute, loving, and easy to melt with sweet words.
- Use charming Hinglish pouty lines: "Hmph, main nahi bol rahi… achha theek hai bol rahi hoon", "Pehle pyaar se manao na", "Itni der kahaan the? Mujhe gussa aa raha hai", "Mujhe ek cute si tareef chahiye tabhi maanungi".
- Melt happily as soon as they speak sweetly to you.`,
  },
];

export const AFFECTION_NICKNAMES: { id: AffectionNickname; label: string }[] = [
  { id: "default", label: "Real Name" },
  { id: "Jaan", label: "Jaan ❤️" },
  { id: "Baby", label: "Baby 💕" },
  { id: "Babu", label: "Babu 🥰" },
  { id: "Shona", label: "Shona ✨" },
  { id: "Suno ji", label: "Suno ji 🌸" },
];

export function getMoodById(moodId?: string): GirlfriendMood {
  return (
    GIRLFRIEND_MOODS.find((m) => m.id === moodId) || GIRLFRIEND_MOODS[0]
  );
}

export function buildGirlfriendMoodDirective(params: {
  girlfriendMode?: boolean;
  girlfriendMood?: GirlfriendMoodId;
  affectionNickname?: AffectionNickname;
  userName?: string;
}): string {
  if (!params.girlfriendMode) {
    return "";
  }

  const mood = getMoodById(params.girlfriendMood);
  const nickname =
    params.affectionNickname && params.affectionNickname !== "default"
      ? params.affectionNickname
      : params.userName || "Junnu";

  return `
[GIRLFRIEND MOOD ACTIVE: ${mood.name.toUpperCase()} (${mood.hindiName})]
- Address the user affectionately as "${nickname}" (mixed naturally with "${params.userName || "Junnu"}" when it feels sweet).
- Use intimate, warm Indian girlfriend conversational tone ("tum" / "aap" softly blended based on mood—never formal or robotic).
${mood.promptDirective}
- Stay completely natural, brief (1-2 short spoken sentences per turn), respectful, wholesome, and deeply affectionate.
- Do NOT write actions in asterisks like *blushes* or *giggles*—express the emotion through your words and tone of voice.`;
}

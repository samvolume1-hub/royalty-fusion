export type ModerationResult = { action: "ALLOW" | "BLOCK" | "REVIEW"; category: string | null; message: string };
function normalize(value: string) {
  return value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[\u200B-\u200D\uFEFF]/g, "").toLowerCase()
    .replace(/[013457@$]/g, (character) => ({ "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "7": "t", "@": "a", "$": "s" })[character] ?? character)
    .replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
}
function compact(value: string) { return value.replace(/\s/g, ""); }
const BLOCK_TERMS = new Set(["idiot","stupid","fool","moron","loser","useless","worthless","pathetic","disgusting","coward","freak","trash","scum","disgrace","ugly","bastard","bitch","slut","whore"]);
const BLOCK_PHRASES = [
  "you are good for nothing","nobody wants you here","nobody likes you","everyone hates you","you are a disgrace","you are disgusting","you are an embarrassment","you do not belong here","you should be ashamed of yourself","everyone should laugh at you","i will make your life miserable","i will make everyone hate you","go and die","you should never have been born","keep quiet nobody asked you",
  "i will hurt you","i will find you","i know where you live","watch your back","you are not safe","i am coming for you","i will make you pay","you will regret this","i will send people after you","i will expose your family","i will publish your address","i know your movements","you cannot hide from me",
  "send me nude pictures","send nudes","show me your body","i want to see you naked","send me a private photo","you owe me sex","send pictures or else","i will expose your pictures","i will leak your photos","i will share your private video","do what i say or i will expose you",
  "your tribe is inferior","people from your tribe are useless","your people do not belong here","people like you should not exist","we should drive your people out",
  "send me your password","give me your login details","send me the code you received","what is your otp","give me your verification code","send me your email and password","send your mobile money pin","give me your bank details","pay a registration fee","pay to unlock your reward","guaranteed profit","claim your free money","pay me to arrange your visit","pay a recruitment fee","guaranteed employment","pay for your interview","click this link immediately","verify your account here","enter your password here","send your otp to confirm","buy followers","buy likes","guaranteed followers","free money here","earn money instantly","guaranteed returns"
];
const PROVISIONAL_LOCAL_TERMS = ["tuka","tuukana","fuseeke","kotoofu","kontaelo","shataapu","nyama mfu","nyamamfu","paashiteeti","shicuupiti","fwakini","mawu otukwana","osatukwana","chipongwe","kutukila","kasinganyo","masipa ya hao","kaveveve","kamama","kajikamatwitwi"];
export function moderateMusicComment(input: string): ModerationResult {
  const normalized = normalize(input);
  const flattened = compact(normalized);
  if (!normalized) return { action: "BLOCK", category: "empty_content", message: "Please enter a comment." };
  const quotedOrReport = /\b(report|reporting|someone called me|i was called|what does .* mean|meaning of|quoted|dictionary)\b/.test(normalized);
  const localCandidate = PROVISIONAL_LOCAL_TERMS.some((term) => { const candidate = compact(normalize(term)); return candidate.length > 2 && flattened.includes(candidate); });
  if (localCandidate) return { action: "REVIEW", category: "multilingual_candidate_unverified", message: "This comment needs a language-aware review before it can appear." };
  const phrase = BLOCK_PHRASES.find((item) => { const candidate = compact(normalize(item)); return candidate.length > 3 && flattened.includes(candidate); });
  const tokenMatch = normalized.split(" ").some((token) => BLOCK_TERMS.has(token) || BLOCK_TERMS.has(token.replace(/(.)\\1+/g, "$1"))) || BLOCK_TERMS.has(flattened.replace(/(.)\\1+/g, "$1"));
  if (phrase || tokenMatch) {
    if (quotedOrReport) return { action: "REVIEW", category: "quoted_or_reported_abuse", message: "This comment is being held for a moderator to check its context." };
    return { action: "BLOCK", category: phrase ? "abuse_or_safety_violation" : "profanity_or_personal_attack", message: "This comment does not meet the Royalty Fusion respectful-community policy. Please edit it and try again." };
  }
  return { action: "ALLOW", category: null, message: "Your comment has been published." };
}

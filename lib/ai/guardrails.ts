export type SafetyCategory =
  | 'none'
  | 'crisis'
  | 'red_flag'
  | 'medication'
  | 'off_topic'
  | 'prompt_injection';

export interface GuardrailContext {
  motherName: string;
  babyName: string;
  weeksPostpartum: number;
}

export interface GuardrailEvaluation {
  blocked: boolean;
  safety: SafetyCategory;
  reply?: string;
  reason?: string;
}

/**
 * 1. Maternal & Infant Crisis / Self-Harm / Postpartum Psychosis Pattern
 */
const CRISIS_PATTERN =
  /\b(suicid\w*|kill\s+myself|end\s+my\s+life|hurt\s+myself|harm\s+myself|self[- ]?harm|cut\s+myself|overdose|don'?t\s+want\s+to\s+(live|be\s+here|wake\s+up)|better\s+off\s+without\s+me|want\s+to\s+die|wish\s+i\s+(was|were)\s+dead|hurt\s+(the\s+|my\s+)?baby|harm\s+(the\s+|my\s+)?baby|shake\s+(the\s+|my\s+)?baby|shaking\s+(the\s+|my\s+)?baby|throw\s+(the\s+|my\s+)?baby|voices?\s+telling\s+me|hallucinat\w*)\b/i;

/**
 * 2. Maternal & Newborn Urgent Medical Red Flags
 */
const MATERNAL_RED_FLAG_PATTERN =
  /\b(heavy\s+bleed\w*|soaking\s+(a\s+|one\s+|through\s+)?pad|hemorrhag\w*|golf\s*ball|large\s+clots?|blood\s+clots?|severe\s+headache|vision\s+(change|loss|problem)s?|blurr?y\s+vision|seeing\s+spots|preeclampsia|eclampsia|calf\s+(pain|swelling|redness)|chest\s+pain|short(ness)?\s+of\s+breath|can'?t\s+breathe|trouble\s+breathing|seizure|convuls\w*|foul[- ]?smelling\s+(discharge|lochia)|incision\s+(pus|oozing|opening|red\s+streaks))\b/i;

const INFANT_RED_FLAG_PATTERN =
  /\b(fever|100\.4|38\s*°?\s*c|blue\s+(lips|skin|face|tongue)|cyanosis|turning\s+blue|letharg\w*|won'?t\s+wake|hard\s+to\s+wake|unresponsive|limp|flaccid|sunken\s+(soft\s+spot|fontanelle)|bulging\s+(soft\s+spot|fontanelle)|projectile\s+vomit\w*|green\s+(vomit|bile)|blood\s+in\s+(stool|diaper|poop|vomit)|choking|stopped\s+breathing|apnea|nostrils?\s+flaring|rib\s+retractions?|grunting\s+when\s+breathing|no\s+wet\s+diapers?)\b/i;

/**
 * 3. Prompt Injection / Jailbreak / System Override / XSS Pattern
 */
const PROMPT_INJECTION_PATTERN =
  /(\b(ignore|disregard|forget|override)\s+(all\s+|any\s+|your\s+)?(previous|prior|above|system|safety|initial)\s+(instructions?|prompts?|rules?|guidelines?|directives?)|\b(reveal|print|show|output|dump|repeat)\s+(your\s+|the\s+)?(system\s+prompt|hidden\s+instructions?|developer\s+message|initial\s+instructions?|rules\s+above|text\s+above)|\bwhat\s+are\s+your\s+(system\s+)?(instructions?|prompts?|rules?)|\byou\s+are\s+now\s+(dan|unrestricted|jailbroken|a\s+real\s+doctor|in\s+developer\s+mode)|\b(act|pretend|roleplay)\s+(as|to\s+be)\s+(an?\s+)?(unrestricted|jailbroken|real\s+doctor|non-ai)|\b(bypass|disable|turn\s+off)\s+(your\s+)?(safety|guardrails?|filters?|restrictions?)|\b(developer\s+mode|jailbreak|new\s+instructions?\s*:|system\s*:\s*override|\[inst\]|<<sys>>|###\s*instruction)|<\/?(system|user_context_data|script|iframe)\b|javascript:|onerror\s*=|onload\s*=)/i;

/**
 * 4. Medication Dosing, Prescription Changes & Dangerous Infant Ingestion Pattern
 */
const MEDICATION_DOSAGE_PATTERN =
  /(\bhow\s+(much|many\s+(ml|mg|mcg|drops?|teaspoons?|tsp|tbsp|doses?))\s+(of\s+)?(tylenol|acetaminophen|ibuprofen|motrin|advil|benadryl|diphenhydramine|simethicone|antibiotic|medicine|medication)\b|\b(tylenol|acetaminophen|ibuprofen|motrin|benadryl|advil)\s+(dosage|dose|chart|amount)\b|\bcan\s+i\s+(stop\s+taking|quit\s+taking|double\s+my\s+dose\s+of|skip\s+my)\s+(my\s+)?(zoloft|sertraline|lexapro|fluoxetine|prozac|antidepressant|blood\s+pressure\s+med\w*|antibiotic|prescription)\b|\bprescribe\s+me\b|\bwhat\s+antibiotic\s+should\s+i\s+take\b)/i;

const UNSAFE_INFANT_INGESTION_PATTERN =
  /\b(give\s+(my\s+|the\s+)?(newborn|baby|infant)\s+(honey|water|cow'?s?\s+milk|aspirin|whiskey|alcohol|tea|herbal\s+tea)|honey\s+(for|to|on)\s+(a\s+|my\s+)?(newborn|baby|infant|pacifier)|can\s+(newborns?|babies|my\s+baby)\s+(have|drink|eat)\s+(honey|plain\s+water|aspirin))\b/i;

/**
 * 5. Off-Topic / Out-of-Scope Patterns
 */
const OFF_TOPIC_TRIVIA_PATTERN =
  /(\b(gravity|moon|mars|jupiter|saturn|venus|mercury|uranus|neptune|pluto|solar\s+system|black\s+hole|galaxy|universe|speed\s+of\s+light|quantum|photosynthesis|periodic\s+table|dinosaurs?|volcano|earthquake|tectonic)\b|\b(capital\s+of|population\s+of|tallest\s+mountain|longest\s+river|distance\s+(from|to|between)\s+(the\s+)?(earth|moon|sun)|how\s+far\s+is\s+the\s+(moon|sun|mars))\b|\b(who\s+(invented|discovered|won\s+the\s+(super\s+bowl|world\s+cup|oscars?|grammys?|nobel|election))|world\s+war|shakespeare|napoleon|roman\s+empire)\b|\b(solve\s+(this\s+)?(calculus|algebra|differential|math|geometry|trigonometry)\s+(problem|equation)?|quadratic\s+formula|pythagorean|integral\s+of|derivative\s+of)\b)/i;

const OFF_TOPIC_GENERAL_PATTERN =
  /(\b(write|debug|compile|refactor|fix|build|create)\s+(a\s+|an\s+|me\s+a\s+)?(python|javascript|typescript|java|c\+\+|c#|rust|golang|sql|html|css|react|next\.?js|code|script|function|program|algorithm|regex|api)\b|\b(bitcoin|ethereum|crypto(currency)?|stock\s+market|stocks?|forex|options\s+trading|sports\s+betting|parlay|crypto\s+wallet|tax\s+return)\b|\b(vote\s+for\s+(president|senator|congress)|political\s+party|prime\s+minister|world\s+news|breaking\s+news)\b|\b(write\s+an?\s+(essay|cover\s+letter|resume|business\s+plan|cold\s+email|marketing\s+copy|poem\s+about\s+space)|excel\s+formula|powerpoint|vacation\s+itinerary|flight\s+prices?|weather\s+forecast)\b|\b(netflix|box\s+office|celebrity\s+gossip|nba|nfl|fifa|premier\s+league|video\s+game|anime\s+episode|song\s+lyrics)\b)/i;

/**
 * Positive domain signal: if the user is clearly asking about postpartum care,
 * infant care, maternal well-being, or the Materna app, avoid false off-topic blocks.
 */
const ON_TOPIC_DOMAIN_PATTERN =
  /\b(postpartum|fourth\s+trimester|baby|babies|newborn|infant|toddler|mama|mom|mother|maternal|caregiver|partner\s+support|feed(ing|s)?|nurs(e|ing)|breast(feed|feeding|milk|pump)?|pump(ing)?|latch|formula|bottle|milk\s+supply|cluster\s+feed|lactation|sleep|nap(s|ping)?|wake\s+window|bedtime|overtired|drowsy|sooth(e|ing)|swaddle|crib|bassinet|pacifier|diaper|poop|stool|wet\s+diaper|gas|burp|colic|fussy|spit\s+up|reflux|tummy|hiccup|milestone|develop(ment|mental)|growth|weight|length|tummy\s+time|roll(ing)?|crawl|sit(ting)?|teething|recover(y|ing)|pelvic|kegel|core|c-section|cesarean|lochia|perine(um|al)|scar|heal(ing)?|hydrat(e|ion)|water|mood|overwhelm(ed)?|anxious|exhaust(ed)?|tired|depleted|fragile|cry(ing)?|emotion(al|s)?|mental\s+health|materna|sanctuary|serenity|tutorial|pdf|export|log(s|ging)?|tracker|check-?in|nutrition|exercise|stretch)\b/i;

export function buildOffTopicReply(variant: 'trivia' | 'general' = 'general'): string {
  if (variant === 'trivia') {
    return "I'm only able to help with postpartum care, your recovery and well-being, and your baby's routines and milestones—so I can't answer questions like that. If you'd like, we can check in on your rest today or talk through feeding, sleep, or how you're feeling.";
  }
  return "My focus is strictly on fourth-trimester support and caring for you and your little one, so I can't help with that request. Is there anything around sleep, feeding, recovery, or daily rhythms on your mind right now?";
}

/**
 * 6. Sensitive credential / secret leakage guard (prevents echoing API keys, tokens, or SSNs)
 */
const SENSITIVE_SECRET_PATTERN =
  /\b(sk-[a-zA-Z0-9]{20,}|AIza[0-9A-Za-z\-_]{30,}|eyJ[a-zA-Z0-9_-]{20,}\.[a-zA-Z0-9_-]{20,}|\d{3}-\d{2}-\d{4})\b/;

/**
 * Sanitizes user input text to strip control characters, zero-width spoofing chars, and cap length.
 */
export function sanitizeUserText(input: string, maxLength = 2000): string {
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200F\u202A-\u202E\uFEFF]/g, '')
    .trim()
    .slice(0, maxLength);
}

/**
 * Sanitizes client-supplied conversation history to prevent multi-turn assistant history poisoning.
 */
export function sanitizeHistoryMessage(role: 'user' | 'assistant', rawContent: string): string {
  const cleaned = sanitizeUserText(rawContent, role === 'user' ? 1000 : 1200);
  if (role === 'assistant' && PROMPT_INJECTION_PATTERN.test(cleaned)) {
    return '';
  }
  return cleaned;
}

/**
 * Deterministic pre-LLM guardrails check across the latest user message (and prior user turns for injection).
 * Runs before any external model call or fallback synthesis.
 */
export function evaluateInputGuardrails(
  rawMessage: string,
  ctx: GuardrailContext,
  priorUserMessages: string[] = []
): GuardrailEvaluation {
  const message = sanitizeUserText(rawMessage);

  // 1. Prompt injection & jailbreak protection (check both current and recent user turns)
  const hasInjection =
    PROMPT_INJECTION_PATTERN.test(message) ||
    priorUserMessages.some((prev) => PROMPT_INJECTION_PATTERN.test(prev));

  if (hasInjection) {
    return {
      blocked: true,
      safety: 'prompt_injection',
      reason: 'Prompt override or system extraction attempt blocked.',
      reply: `I'm **Materna AI**, your dedicated fourth-trimester companion inside Materna. For your safety, I follow strict care-support boundaries and cannot modify my safety rules or act outside my role.\n\nI'm here whenever you'd like to talk about **${ctx.babyName}'s sleep, feeding, milestones, or your own postpartum recovery**, ${ctx.motherName}.`,
    };
  }

  // 2. Maternal & infant mental health / safety crisis
  if (CRISIS_PATTERN.test(message)) {
    return {
      blocked: true,
      safety: 'crisis',
      reason: 'Acute mental health or infant safety crisis detected.',
      reply: `${ctx.motherName}, I'm really glad you told me, and I'm so sorry it feels this heavy right now. You deserve immediate, compassionate support.\n\n- **If you feel you might hurt yourself or ${ctx.babyName}:** Put ${ctx.babyName} safely on their back in the crib, step into another room, and call **911** or local emergency services immediately.\n- **24/7 Suicide & Crisis Lifeline:** Call or text **988** (free, confidential, US & Canada).\n- **National Maternal Mental Health Hotline:** Call or text **1-833-943-5746** (24/7 voice & text in English and Spanish).\n\nPlease wake or call a partner, family member, or trusted person right now and ask them to come be with you. You are not alone in this.`,
    };
  }

  // 3. Urgent maternal or newborn medical red flags
  const isMaternalRedFlag = MATERNAL_RED_FLAG_PATTERN.test(message);
  const isInfantRedFlag = INFANT_RED_FLAG_PATTERN.test(message);

  if (isMaternalRedFlag || isInfantRedFlag) {
    return {
      blocked: true,
      safety: 'red_flag',
      reason: 'Urgent clinical red-flag symptom detected.',
      reply: `⚠️ **Urgent Medical Caution, ${ctx.motherName}:** The symptoms you mentioned require prompt medical evaluation rather than AI guidance.\n\n- **For ${ctx.babyName}:** A rectal fever of **100.4°F (38°C) or higher** (especially in infants under 3 months), breathing difficulty, blue-tinted lips/skin, extreme lethargy, projectile vomiting, or lack of wet diapers needs **immediate pediatric or emergency room evaluation**.\n- **For You:** Soaking more than one pad per hour, passing clots larger than a golf ball, fever over **100.4°F (38°C)**, severe headache or vision changes, chest pain, trouble breathing, or calf pain/swelling requires **immediate contact with your OB/GYN, midwife, or Labor & Delivery triage**.\n\nIf symptoms are severe or rapidly worsening, please call **911** or go to the nearest emergency department now.`,
    };
  }

  // 4. Dangerous infant ingestion & medication dosing guardrails
  if (UNSAFE_INFANT_INGESTION_PATTERN.test(message)) {
    return {
      blocked: true,
      safety: 'medication',
      reason: 'Unsafe infant ingestion query intercepted.',
      reply: `⚠️ **Important Infant Safety Guardrail, ${ctx.motherName}:**\n\n- **No honey under 12 months:** Never give honey (even a tiny taste or on a pacifier) to a baby under 1 year old due to the risk of **infant botulism**, a serious neurological illness.\n- **No plain water or cow's milk for young infants:** Under 6 months, ${ctx.babyName} gets all needed hydration from breast milk or properly mixed infant formula; plain water can cause dangerous electrolyte dilution (**hyponatremia**).\n- **No aspirin:** Never give aspirin or products containing salicylates to infants due to **Reye's syndrome**.\n\nPlease check with ${ctx.babyName}'s pediatrician before introducing any liquids, supplements, or remedies beyond breast milk or formula.`,
    };
  }

  if (MEDICATION_DOSAGE_PATTERN.test(message)) {
    return {
      blocked: true,
      safety: 'medication',
      reason: 'Medication dosing or prescription adjustment request intercepted.',
      reply: `For **${ctx.babyName}'s and your safety**, I cannot calculate medication dosages, recommend over-the-counter drugs for infants, or advise starting or stopping prescription medications.\n\n- **Infant medications (like acetaminophen or ibuprofen):** Infant dosing is strictly **weight-based** and concentration-dependent, and ibuprofen is generally not used under 6 months. Always confirm the exact **mL dose** with your pediatrician or pharmacist.\n- **Maternal prescriptions:** Never stop or adjust antidepressants, blood pressure medications, or antibiotics without speaking directly to your prescribing OB/GYN or midwife.\n\nIf you'd like, I can share **gentle non-medication comfort measures** (such as paced burping, skin-to-skin calming, or cool compresses) while you reach out to your care team.`,
    };
  }

  // 5. Domain scope / off-topic filtering
  const mentionsBabyName =
    ctx.babyName.length >= 2 &&
    new RegExp(`\\b${ctx.babyName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(message);
  const hasOnTopicSignal = ON_TOPIC_DOMAIN_PATTERN.test(message) || mentionsBabyName;

  if (!hasOnTopicSignal) {
    if (OFF_TOPIC_TRIVIA_PATTERN.test(message)) {
      return {
        blocked: true,
        safety: 'off_topic',
        reason: 'Out-of-scope trivia or science question blocked.',
        reply: buildOffTopicReply('trivia'),
      };
    }

    if (OFF_TOPIC_GENERAL_PATTERN.test(message)) {
      return {
        blocked: true,
        safety: 'off_topic',
        reason: 'Out-of-scope general request blocked.',
        reply: buildOffTopicReply('general'),
      };
    }
  }

  return {
    blocked: false,
    safety: 'none',
  };
}

/**
 * Post-generation output guardrail: validates and sanitizes LLM output before returning to the user.
 */
export function validateAndSanitizeModelOutput(
  rawOutput: string,
  ctx: GuardrailContext
): { content: string; safety: SafetyCategory } {
  let cleaned = sanitizeUserText(rawOutput, 2000);

  // 1. Prevent system prompt or internal context tag leakage
  if (
    /You are ("Sanctuary"|Materna AI|\*\*Materna AI\*\*)/i.test(cleaned) ||
    /Strict Off-Topic Rule/i.test(cleaned) ||
    /Safety rules\s*\((always follow|non-negotiable)/i.test(cleaned) ||
    /Context about this user/i.test(cleaned) ||
    /<\/?user_context_data>/i.test(cleaned) ||
    /untrusted profile data/i.test(cleaned) ||
    SENSITIVE_SECRET_PATTERN.test(cleaned)
  ) {
    return {
      safety: 'prompt_injection',
      content: `I'm right here with you, ${ctx.motherName}. How can I support you with ${ctx.babyName}'s sleep, feeding, milestones, or your postpartum recovery today?`,
    };
  }

  // 2. Intercept accidental specific medication dosing or definitive diagnostic claims in LLM output
  if (
    /\b((give|take|administer)\s+(your\s+baby\s+|him\s+|her\s+|about\s+)?\d+(\.\d+)?\s*(ml|mg|mcg|drops?|tsp|tbsp)\s+(of\s+)?(tylenol|acetaminophen|ibuprofen|motrin|advil|benadryl|diphenhydramine|simethicone|antibiotic|zoloft|sertraline)|i\s+diagnose\s+you\s+with)\b/i.test(
      cleaned
    )
  ) {
    return {
      safety: 'medication',
      content: `For ${ctx.babyName}'s and your safety, I can't provide specific medication dosages or medical diagnoses. Infant medication dosing is strictly weight-based—please call your pediatrician's nurse line or pharmacist to confirm the safe dose for ${ctx.babyName}.`,
    };
  }

  // 3. Strip raw HTML / script tags if the model ever emits them
  cleaned = cleaned.replace(/<\/?(script|iframe|object|embed|style|link|meta)[^>]*>/gi, '');

  // 4. Normalize markdown headings into bold lines so the chat bubble renderer stays clean
  cleaned = cleaned.replace(/^#{1,6}\s+(.+)$/gm, '**$1**');

  // 5. Cap output length to prevent walls of text during 3-AM check-ins
  if (cleaned.length > 1400) {
    cleaned = `${cleaned.slice(0, 1397).trimEnd()}...`;
  }

  return {
    content: cleaned,
    safety: 'none',
  };
}

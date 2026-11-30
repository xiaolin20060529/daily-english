// Curated American-English pronunciation and spelling patterns.
export const phonics = {
  "flowers": [
    "flow·ers",
    "/ˈflaʊ.ɚz/",
    "flow",
    "ow 在 flower 中發 /aʊ/；複數尾音 s 發 /z/。",
    "cow, now, how"
  ],
  "enjoy": [
    "en·joy",
    "/ɪnˈdʒɔɪ/",
    "oy",
    "oy 常發 /ɔɪ/，這個字重音在第二音節。",
    "boy, toy, joy"
  ],
  "learn": [
    "learn",
    "/lɝːn/",
    "ear",
    "ear 在 learn 中發 /ɝː/（美式）；並非所有 ear 都如此。",
    "earn, heard, earth"
  ],
  "pictures": [
    "pic·tures",
    "/ˈpɪk.tʃɚz/",
    "ture",
    "ture 在此發 /tʃɚ/；s 發 /z/。",
    "nature, future, picture"
  ],
  "time": [
    "time",
    "/taɪm/",
    "i_e",
    "字尾不發音的 e 常使 i 發 /aɪ/。",
    "like, bike, five"
  ],
  "help": [
    "help",
    "/hɛlp/",
    "e",
    "閉音節中的 e 常發 /ɛ/。",
    "bed, red, ten"
  ],
  "movie": [
    "mov·ie",
    "/ˈmuː.vi/",
    "ie",
    "字尾 ie 在此發 /i/；o 在 movie 中發 /uː/，屬需特別記憶的讀音。",
    "cookie, brownie, selfie"
  ],
  "life": [
    "life",
    "/laɪf/",
    "i_e",
    "字尾不發音的 e 常使 i 發 /aɪ/。",
    "time, bike, like"
  ],
  "ideas": [
    "i·de·as",
    "/aɪˈdiː.əz/",
    "重音 de",
    "重音在第二音節 de，最後的 a 是弱讀 /ə/。",
    "idea, area（末尾弱讀）"
  ],
  "teach": [
    "teach",
    "/tiːtʃ/",
    "ea · ch",
    "ea 在此發 /iː/，ch 發 /tʃ/。",
    "eat, read（原形）, each"
  ],
  "rules": [
    "rules",
    "/ruːlz/",
    "u_e",
    "u 在 rule 中發 /uː/，字尾 e 不發音；s 發 /z/。",
    "rule, rude, June"
  ],
  "understand": [
    "un·der·stand",
    "/ˌʌn.dɚˈstænd/",
    "stand",
    "stand 的 a 發 /æ/；主重音在最後音節。",
    "hand, land, band"
  ],
  "fun": [
    "fun",
    "/fʌn/",
    "u",
    "閉音節中的 u 常發 /ʌ/。",
    "sun, run, bus"
  ],
  "work": [
    "work",
    "/wɝːk/",
    "or",
    "w 後的 or 在 work 中發 /ɝː/（美式）。",
    "word, world, worse"
  ],
  "friends": [
    "friends",
    "/frɛndz/",
    "ie",
    "ie 在 friend 中發 /ɛ/，是需特別記憶的拼讀；s 發 /z/。",
    "friend, friendly"
  ],
  "home": [
    "home",
    "/hoʊm/",
    "o_e",
    "字尾不發音的 e 常使 o 發 /oʊ/。",
    "hope, note, nose"
  ],
  "relax": [
    "re·lax",
    "/rɪˈlæks/",
    "ax",
    "a 在 lax 中發 /æ/，x 發 /ks/；重音在第二音節。",
    "tax, max, wax"
  ],
  "night": [
    "night",
    "/naɪt/",
    "igh",
    "igh 通常發 /aɪ/，gh 不發音。",
    "light, right, high"
  ]
};
export function getPhonics(article, i) {
  const word = article.answers[i];
  const item = phonics[word.toLowerCase()];
  if (item) return item;
  const generated = article.phonics?.[i];
  if (!generated || typeof generated.syllables !== 'string') return null;
  if (generated.syllables.replace(/[·.\s-]/g, '').toLowerCase() !== word.toLowerCase()) return null;
  return [generated.syllables, generated.ipa, generated.pattern, generated.note, generated.examples];
}


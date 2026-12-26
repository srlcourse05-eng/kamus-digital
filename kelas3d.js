const KE = {"morning": "🌅", "afternoon": "🌞", "evening": "🌇", "hello": "👋", "howareyou": "🤔", "goodbye": "👋", "seeyou": "🤝", "boy": "👦", "girl": "👧", "father": "👨", "mother": "👩", "brother": "👦", "sister": "👧", "grandfather": "👴", "grandmother": "👵", "book": "📕", "pencil": "✏", "bag": "🎒", "chair": "🪑", "table": "🍽", "pen": "🖊", "ruler": "📏", "eraser": "🧽", "cow": "🐄", "goat": "🐐", "duck": "🦆", "bird": "🐦", "dog": "🐕", "fish": "🐟", "cat": "🐈", "elephant": "🐘", "lion": "🦁", "monkey": "🐒", "giraffe": "🦒", "deer": "🦌", "turtle": "🐢", "apple": "🍎", "banana": "🍌", "mango": "🥭", "watermelon": "🍉", "bread": "🍞", "milk": "🥛", "egg": "🥚", "rice": "🍚", "noodles": "🍜", "miaceh": "🍜", "chicken": "🍗", "juice": "🧃", "water": "💧", "tea": "🍵", "coffee": "☕", "icecream": "🍨", "salt": "🧂", "lemon": "🍋", "chili": "🌶", "chocolate": "🍫", "cake": "🍰", "bakso": "🍲", "egg_fried": "🍳", "big": "🐘", "small": "🐜", "tall": "🦒", "short": "🐧", "head": "👤", "eyes": "👀", "ears": "👂", "nose": "👃", "mouth": "👄", "hand": "✋", "leg": "🦵", "read": "📖", "reading": "📖", "write": "✍", "study": "📚", "swim": "🏊", "run": "🏃", "go": "🚶", "eat": "🍽", "drink": "🥤", "pray": "🤲", "playing": "⚽", "cooking": "🍳", "watching": "📺", "sleeping": "😴", "bathing": "🛀", "singing": "🎤", "bike": "🚲", "car": "🚗", "bus": "🚌", "motorcycle": "🏍", "train": "🚆", "pedicab": "🛺", "airplane": "✈", "ship": "🚢", "house": "🏠", "bed": "🛏", "ball": "⚽", "sofa": "🛋", "lamp": "💡", "cupboard": "🗄", "wardrobe": "🚪", "pillow": "🛌", "stove": "🔥", "fridge": "🧊", "sink": "🚰", "bathtub": "🛁", "soap": "🧼", "livingroom": "🛋", "diningroom": "🍽", "bedroom": "🛏", "bathroom": "🛁", "kitchen": "🍳", "garage": "🚗", "canteen": "🍽", "classroom": "🏫", "prayerroom": "🕌", "office": "🏢", "libraryroom": "📚", "library": "📚", "jhs": "🏫", "clean": "✨", "dirty": "💩", "tidy": "🗂", "breakfast": "🍞", "lunch": "🍚", "dinner": "🍗", "tshirt": "👕", "trousers": "👖", "skirt": "👗", "uniform": "👔", "hat": "👒", "shoes": "👞", "stomachache": "🤢", "headache": "🤕", "toothache": "🦷", "fever": "🤒", "cough": "😷", "cold": "🤧", "doctor": "👨‍⚕️", "pilot": "👨‍✈️", "teacher": "👩‍🏫", "chef": "👨‍🍳", "architect": "📐", "happy": "😄", "sad": "😢", "angry": "😠", "tired": "😫", "hungry": "😋", "worried": "😟", "museum": "🏛", "bali": "🏖", "bromo": "🌋", "dufan": "🎡", "flag": "🇮🇩", "sackrace": "🏃", "mountain": "⛰", "tree": "🌳", "rain": "🌧", "what": "❓", "where": "📍", "when": "🕐", "who": "🧑", "how": "🤔", "tomorrow": "🌄", "yesterday": "⏮", "lastweek": "🗓", "nextweek": "🗓", "yes": "✅", "no": "❌"};
const urlE = c => 'https://cdn.jsdelivr.net/gh/s9e/emoji-assets-noto/dist/svgz/' + [...c].map(x => x.codePointAt(0).toString(16)).filter(x => x !== '200d' && x !== 'fe0f').join('-') + '.svgz';
const gbr = (src, cadangan, kls = '') => `<img class="${kls}" src="${src}" alt="ilustrasi" onerror="this.onerror=null;this.src='${cadangan}'">`;
const emo = (n, kls) => KE[n] ? gbr(urlE(KE[n]), `img/${n}.svg`, kls) : gbr(`img/${n}.svg`, `img/${n}.svg`, kls);
const kotak = isi => `<div class="gbr">${isi}</div>`;
const satu = src => kotak(`<img src="${src}" alt="ilustrasi">`);
const POS = { in: 'in', on: 'on', under: 'under', beside: 'beside', between: 'between', behind: 'behind', infront: 'in front of' };
function gambarKelas(g) {
  if (g[0] === '#') return satu(svg(bola(80, 58, 50, g)));
  let m;
  if ((m = g.match(/^num(\d+)$/))) return satu(svg([8, 6, 4, 2].map(d => teks(80 + d, 82 + d, 68, m[1], '#1e3a8a')).join('') + teks(80, 82, 68, m[1], '#f59e0b')));
  if ((m = g.match(/^n(\d+)$/))) g = m[1] + 'xapple';
  if ((m = g.match(/^(\d+)x(\w+)$/))) return kotak(`<div class="banyak">${emo(m[2], 'kecil').repeat(+m[1])}</div>`);
  if ((m = g.match(/^m(\d+)$/))) return satu(src3d({ English: BULAN[+m[1]], JenisKata: 'noun' }));
  const hari = HARI.find(h => h.toLowerCase() === g);
  if (hari) return satu(src3d({ English: hari, JenisKata: 'noun' }));
  if (POS[g]) return satu(src3d({ English: POS[g], JenisKata: 'preposition' }));
  if (BENTUK[g]) return satu(svg(BENTUK[g]));
  const banding = { c1: ['giraffe', 'deer'], c2: ['elephant', 'cat'], c3: ['mountain', 'house'], s1: ['elephant', 'lion', 'cat'], s2: ['giraffe', 'deer', 'monkey'], s3: ['ship', 'car', 'bike'] }[g];
  if (banding) return kotak(banding.map((n, i) => emo(n, 'u' + i)).join(''));
  return kotak(emo(g));
}

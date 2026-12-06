// The word list: Indonesian words with an English gloss, plus a few English
// words where Indonesian has almost none (Q, X, Z). Every letter A–Z has at
// least two words, and no word ends in Q or X, so a chain can never strand
// the player on a letter with no answer. `m` is the clue shown after a word
// is found (and by the hint button before it).

export const WORDS = [
  // A
  { w: 'API', m: 'fire', lang: 'ID' },
  { w: 'AYAM', m: 'chicken', lang: 'ID' },
  { w: 'ANGIN', m: 'wind', lang: 'ID' },
  { w: 'APEL', m: 'apple', lang: 'ID' },
  { w: 'AKAR', m: 'root', lang: 'ID' },
  { w: 'ANAK', m: 'child', lang: 'ID' },
  { w: 'ASAP', m: 'smoke', lang: 'ID' },
  { w: 'ARENA', m: 'arena', lang: 'ID' },
  { w: 'ATLAS', m: 'atlas', lang: 'ID' },
  { w: 'AROMA', m: 'aroma', lang: 'ID' },
  { w: 'AWAN', m: 'cloud', lang: 'ID' },
  // B
  { w: 'BOLA', m: 'ball', lang: 'ID' },
  { w: 'BUKU', m: 'book', lang: 'ID' },
  { w: 'BURUNG', m: 'bird', lang: 'ID' },
  { w: 'BINTANG', m: 'star', lang: 'ID' },
  { w: 'BATU', m: 'stone', lang: 'ID' },
  { w: 'BUNGA', m: 'flower', lang: 'ID' },
  { w: 'BERAS', m: 'rice', lang: 'ID' },
  { w: 'BAYI', m: 'baby', lang: 'ID' },
  { w: 'BESI', m: 'iron', lang: 'ID' },
  { w: 'BAJU', m: 'clothes', lang: 'ID' },
  { w: 'BEBEK', m: 'duck', lang: 'ID' },
  // C
  { w: 'CINTA', m: 'love', lang: 'ID' },
  { w: 'CERAH', m: 'bright', lang: 'ID' },
  { w: 'CEPAT', m: 'fast', lang: 'ID' },
  { w: 'CACING', m: 'worm', lang: 'ID' },
  { w: 'CANGKIR', m: 'cup', lang: 'ID' },
  { w: 'CERITA', m: 'story', lang: 'ID' },
  { w: 'COKLAT', m: 'chocolate', lang: 'ID' },
  // D
  { w: 'DANAU', m: 'lake', lang: 'ID' },
  { w: 'DAUN', m: 'leaf', lang: 'ID' },
  { w: 'DINGIN', m: 'cold', lang: 'ID' },
  { w: 'DAPUR', m: 'kitchen', lang: 'ID' },
  { w: 'DELAPAN', m: 'eight', lang: 'ID' },
  { w: 'DURI', m: 'thorn', lang: 'ID' },
  { w: 'DOMBA', m: 'sheep', lang: 'ID' },
  { w: 'DADU', m: 'dice', lang: 'ID' },
  // E
  { w: 'EMAS', m: 'gold', lang: 'ID' },
  { w: 'ENAK', m: 'tasty', lang: 'ID' },
  { w: 'ELANG', m: 'eagle', lang: 'ID' },
  { w: 'EMBUN', m: 'dew', lang: 'ID' },
  { w: 'EKOR', m: 'tail', lang: 'ID' },
  // F
  { w: 'FOTO', m: 'photo', lang: 'ID' },
  { w: 'FAJAR', m: 'dawn', lang: 'ID' },
  { w: 'FOKUS', m: 'focus', lang: 'ID' },
  { w: 'FERI', m: 'ferry', lang: 'ID' },
  // G
  { w: 'GAJAH', m: 'elephant', lang: 'ID' },
  { w: 'GULA', m: 'sugar', lang: 'ID' },
  { w: 'GUNUNG', m: 'mountain', lang: 'ID' },
  { w: 'GELAS', m: 'glass', lang: 'ID' },
  { w: 'GEMBIRA', m: 'happy', lang: 'ID' },
  { w: 'GARIS', m: 'line', lang: 'ID' },
  { w: 'GURU', m: 'teacher', lang: 'ID' },
  // H
  { w: 'HUJAN', m: 'rain', lang: 'ID' },
  { w: 'HATI', m: 'heart', lang: 'ID' },
  { w: 'HARIMAU', m: 'tiger', lang: 'ID' },
  { w: 'HIJAU', m: 'green', lang: 'ID' },
  { w: 'HADIAH', m: 'gift', lang: 'ID' },
  { w: 'HEBAT', m: 'great', lang: 'ID' },
  // I
  { w: 'IKAN', m: 'fish', lang: 'ID' },
  { w: 'ISTANA', m: 'palace', lang: 'ID' },
  { w: 'INTAN', m: 'diamond', lang: 'ID' },
  { w: 'INDAH', m: 'beautiful', lang: 'ID' },
  { w: 'ILMU', m: 'knowledge', lang: 'ID' },
  // J
  { w: 'JALAN', m: 'road', lang: 'ID' },
  { w: 'JERUK', m: 'orange', lang: 'ID' },
  { w: 'JAMBU', m: 'guava', lang: 'ID' },
  { w: 'JENDELA', m: 'window', lang: 'ID' },
  { w: 'JANTUNG', m: 'heart (organ)', lang: 'ID' },
  { w: 'JARI', m: 'finger', lang: 'ID' },
  // K
  { w: 'KUCING', m: 'cat', lang: 'ID' },
  { w: 'KERTAS', m: 'paper', lang: 'ID' },
  { w: 'KUNCI', m: 'key', lang: 'ID' },
  { w: 'KOPI', m: 'coffee', lang: 'ID' },
  { w: 'KAPAL', m: 'ship', lang: 'ID' },
  { w: 'KELAPA', m: 'coconut', lang: 'ID' },
  { w: 'KAKI', m: 'foot', lang: 'ID' },
  { w: 'KACA', m: 'glass (mirror)', lang: 'ID' },
  // L
  { w: 'LAUT', m: 'sea', lang: 'ID' },
  { w: 'LANGIT', m: 'sky', lang: 'ID' },
  { w: 'LEMBUT', m: 'soft', lang: 'ID' },
  { w: 'LOMPAT', m: 'jump', lang: 'ID' },
  { w: 'LUKIS', m: 'paint', lang: 'ID' },
  { w: 'LAYAR', m: 'screen / sail', lang: 'ID' },
  { w: 'LEBAH', m: 'bee', lang: 'ID' },
  // M
  { w: 'MADU', m: 'honey', lang: 'ID' },
  { w: 'MEJA', m: 'table', lang: 'ID' },
  { w: 'MIMPI', m: 'dream', lang: 'ID' },
  { w: 'MOBIL', m: 'car', lang: 'ID' },
  { w: 'MERAH', m: 'red', lang: 'ID' },
  { w: 'MATA', m: 'eye', lang: 'ID' },
  { w: 'MAWAR', m: 'rose', lang: 'ID' },
  { w: 'MALAM', m: 'night', lang: 'ID' },
  // N
  { w: 'NAGA', m: 'dragon', lang: 'ID' },
  { w: 'NASI', m: 'rice (cooked)', lang: 'ID' },
  { w: 'NELAYAN', m: 'fisher', lang: 'ID' },
  { w: 'NAMA', m: 'name', lang: 'ID' },
  { w: 'NANAS', m: 'pineapple', lang: 'ID' },
  { w: 'NURI', m: 'parrot', lang: 'ID' },
  // O
  { w: 'OBAT', m: 'medicine', lang: 'ID' },
  { w: 'OMBAK', m: 'wave', lang: 'ID' },
  { w: 'ORANG', m: 'person', lang: 'ID' },
  { w: 'OTAK', m: 'brain', lang: 'ID' },
  // P
  { w: 'PISANG', m: 'banana', lang: 'ID' },
  { w: 'PINTU', m: 'door', lang: 'ID' },
  { w: 'PELANGI', m: 'rainbow', lang: 'ID' },
  { w: 'PANTAI', m: 'beach', lang: 'ID' },
  { w: 'PADI', m: 'rice plant', lang: 'ID' },
  { w: 'PERAHU', m: 'boat', lang: 'ID' },
  { w: 'PENA', m: 'pen', lang: 'ID' },
  { w: 'POHON', m: 'tree', lang: 'ID' },
  // Q — English loanwords; Indonesian has almost no Q words.
  { w: 'QUIZ', m: 'kuis', lang: 'EN' },
  { w: 'QUEEN', m: 'ratu', lang: 'EN' },
  // R
  { w: 'RUMAH', m: 'house', lang: 'ID' },
  { w: 'ROTI', m: 'bread', lang: 'ID' },
  { w: 'RUSA', m: 'deer', lang: 'ID' },
  { w: 'RINDU', m: 'longing', lang: 'ID' },
  { w: 'RAKIT', m: 'raft', lang: 'ID' },
  { w: 'RAJA', m: 'king', lang: 'ID' },
  { w: 'RIMBA', m: 'jungle', lang: 'ID' },
  // S
  { w: 'SUNGAI', m: 'river', lang: 'ID' },
  { w: 'SAPI', m: 'cow', lang: 'ID' },
  { w: 'SENJA', m: 'dusk', lang: 'ID' },
  { w: 'SALJU', m: 'snow', lang: 'ID' },
  { w: 'SAYUR', m: 'vegetable', lang: 'ID' },
  { w: 'SEPEDA', m: 'bicycle', lang: 'ID' },
  { w: 'SINGA', m: 'lion', lang: 'ID' },
  { w: 'SORE', m: 'afternoon', lang: 'ID' },
  // T
  { w: 'TIKUS', m: 'mouse', lang: 'ID' },
  { w: 'TELUR', m: 'egg', lang: 'ID' },
  { w: 'TAMAN', m: 'garden', lang: 'ID' },
  { w: 'TENDA', m: 'tent', lang: 'ID' },
  { w: 'TULIS', m: 'write', lang: 'ID' },
  { w: 'TANGAN', m: 'hand', lang: 'ID' },
  { w: 'TOKO', m: 'shop', lang: 'ID' },
  // U
  { w: 'UDARA', m: 'air', lang: 'ID' },
  { w: 'ULAR', m: 'snake', lang: 'ID' },
  { w: 'UANG', m: 'money', lang: 'ID' },
  { w: 'UNTUNG', m: 'lucky', lang: 'ID' },
  { w: 'UDANG', m: 'shrimp', lang: 'ID' },
  { w: 'UBI', m: 'yam', lang: 'ID' },
  // V — loanwords.
  { w: 'VIDEO', m: 'video', lang: 'ID' },
  { w: 'VILLA', m: 'villa', lang: 'ID' },
  { w: 'VITAMIN', m: 'vitamin', lang: 'ID' },
  // W
  { w: 'WARNA', m: 'colour', lang: 'ID' },
  { w: 'WAKTU', m: 'time', lang: 'ID' },
  { w: 'WAJAN', m: 'frying pan', lang: 'ID' },
  { w: 'WARGA', m: 'citizen', lang: 'ID' },
  { w: 'WANGI', m: 'fragrant', lang: 'ID' },
  // X — loanwords.
  { w: 'XRAY', m: 'sinar-X', lang: 'EN' },
  { w: 'XILOFON', m: 'xylophone', lang: 'ID' },
  // Y
  { w: 'YOGA', m: 'yoga', lang: 'ID' },
  { w: 'YAKIN', m: 'sure', lang: 'ID' },
  // Z
  { w: 'ZEBRA', m: 'zebra', lang: 'ID' },
  { w: 'ZOO', m: 'kebun binatang', lang: 'EN' },
  { w: 'ZAMAN', m: 'era', lang: 'ID' },
];

/** Fast lookup: word -> entry. */
export const WORD_BY_TEXT = new Map(WORDS.map((e) => [e.w, e]));

/** All words starting with `letter` (already upper-case). */
export function wordsStartingWith(letter) {
  return WORDS.filter((e) => e.w.startsWith(letter));
}

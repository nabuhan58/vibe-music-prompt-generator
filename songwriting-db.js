/* =========================================================================
   SONG_DB — Songwriting & Poetry Taxonomy
   RagaBol Studio — Indian & Malayalam AI Songwriting Prompt Generator
   Requires: music-db.js loaded first (defines MUSIC_DB)
   ========================================================================= */

'use strict';

const SONG_DB = {

    /* ---------- 1. SONG LANGUAGES (multilingual + code-switched) ---------- */
    songLanguages: [
        { id: 'malayalam', name: 'Malayalam', note: 'lyric syllabic vowel melody, soft consonants' },
        { id: 'manglish', name: 'Manglish (Malayalam–English code-switch)', note: 'conversational code-mixed verses, English hook lines' },
        { id: 'mappila', name: 'Malabar Mappila Malayalam', note: 'Arabic-inflected phonetics, coastal cadence' },
        { id: 'hindi', name: 'Hindi', note: 'chest-voice resonance, clear diction' },
        { id: 'hindustani_mix', name: 'Hindustani Mix (Sanskritized Hindi + Urdu)', note: 'conversational blend — Dil and Qalb, Pyaar and Ishq in the same song' },
        { id: 'urdu', name: 'Urdu', note: 'guttural ghazal register, melismatic runs' },
        { id: 'tamil', name: 'Tamil', note: 'rhythmic consonant clusters, retroflex emphasis' },
        { id: 'telugu', name: 'Telugu', note: 'rolling r sounds, elongated vowels' },
        { id: 'kannada', name: 'Kannada', note: 'soft consonants, nasal resonance' },
        { id: 'bengali', name: 'Bengali', note: 'nasalized vowels, lyrical flow' },
        { id: 'punjabi', name: 'Punjabi', note: 'high energy, throat-singing quality' },
        { id: 'marathi', name: 'Marathi', note: 'guttural textures, rhythmic drive' },
        { id: 'english', name: 'English', note: 'clear articulate delivery' },
        { id: 'sanskrit', name: 'Sanskrit (chant)', note: 'monastic chant timbre, long sustained vowels' }
    ],

    /* ---------- 2. NAVARASA (classical rasas mapped to moods) ---------- */
    rasas: [
        { id: 'sringara', name: 'Sringara (love / eros)', moods: 'romantic, passionate, yearning' },
        { id: 'hasya', name: 'Hasya (joy / laughter)', moods: 'playful, light, celebratory' },
        { id: 'karuna', name: 'Karuna (compassion / sorrow)', moods: 'melancholic, tender, mournful' },
        { id: 'raudra', name: 'Raudra (fury)', moods: 'fiery, intense, defiant' },
        { id: 'vira', name: 'Vira (heroism)', moods: 'epic, uplifting, valorous' },
        { id: 'bhayanaka', name: 'Bhayānaka (fear)', moods: 'brooding, haunting, tense' },
        { id: 'bibhatsa', name: 'Bibhatsa (revulsion)', moods: 'dark, gritty, surreal' },
        { id: 'adbhuta', name: 'Adbhuta (wonder)', moods: 'mystical, ethereal, awe-struck' },
        { id: 'shanta', name: 'Shanta (peace)', moods: 'serene, meditative, transcendent' }
    ],

    /* ---------- 3. ALANKARAS (traditional poetic devices) ---------- */
    alankaras: [
        { id: 'upama', name: 'Upama (simile)', guide: 'compare two images with like/as — love like a monsoon' },
        { id: 'roopak', name: 'Roopak (metaphor)', guide: 'identify one thing as another — your smile is a lamp' },
        { id: 'atisayokti', name: 'Atishayokti (hyperbole)', guide: 'exaggerate for emotional emphasis' },
        { id: 'anuprasa', name: 'Anuprasa (alliteration)', guide: 'repeat consonant sounds for musicality' },
        { id: 'yamaka', name: 'Yamaka (sound pun)', guide: 'repeat a sound with shifted meaning across lines' },
        { id: 'slesha', name: 'Slesha (bilingual pun)', guide: 'a word that works in two languages at once — ideal for Hindustani mix' },
        { id: 'drishṭānta', name: 'Drishṭānta (illustrative example)', guide: 'prove a feeling through a concrete example' },
        { id: 'svabhāvokti', name: 'Svabhāvokti (natural description)', guide: 'describe nature as if it feels the emotion' }
    ],

    /* ---------- 4. KAAFIYA (rhyme-end word groups) ---------- */
    kaafiya: [
        { lang: 'malayalam', label: '-am rhyme', words: ['sneham (സ്നേഹം, love)', 'virham (വിരഹം, longing)', 'jeevitham (ജീവിതം, life)', 'thaalam (താളം, rhythm)', 'raagam (രാഗം, melody)', 'gaanam (ഗാനം, song)'] },
        { lang: 'malayalam', label: '-oo refrain rhyme', words: ['varu (വരൂ, come)', 'paadu (പാടൂ, sing)', 'kaanoo (കാണൂ, see)', 'nilku (നിൽക്കൂ, stay)', 'poku (പോകൂ, go)'] },
        { lang: 'hindi_urdu', label: '-aa verb rhyme', words: ['aa (come)', 'jaa (go)', 'khaa (eat)', 'laa (take)', 'daa (give)', 'dekhaa (seen)'] },
        { lang: 'hindi_urdu', label: '-aah rhyme', words: ['aah (sigh)', 'nigah (gaze)', 'raah (path)', 'shaah (king)'] },
        { lang: 'hindi_urdu', label: '-aat rhyme', words: ['raat (night)', 'baat (talk / thing)', 'saat (seven)'] },
        { lang: 'hindi_urdu', label: '-aaz rhyme', words: ['awaaz (voice)', 'saaz (instrument)', 'nawaaz (benefactor)'] },
        { lang: 'tamil', label: '-aa rhyme', words: ['vaa (come)', 'paadu (sing)', 'aadu (play)'] },
        { lang: 'tamil', label: '-nnu rhyme', words: ['kannu (eye / child)', 'ponnu (gold / girl)', 'mannu (soil)'] },
        { lang: 'english', label: '-ight rhyme', words: ['night', 'light', 'flight', 'delight'] },
        { lang: 'english', label: '-eam rhyme', words: ['dream', 'gleam', 'stream', 'supreme'] },
        { lang: 'english', label: '-ain rhyme', words: ['rain', 'pain', 'again', 'remain'] },
        { lang: 'english', label: '-ire rhyme', words: ['fire', 'desire', 'higher', 'pyre'] }
    ],

    /* ---------- 5. RADIF (repeating refrain at line end) ---------- */
    radifs: [
        { lang: 'malayalam', text: 'varu (വരൂ)', meaning: 'come' },
        { lang: 'malayalam', text: 'paadu (പാടൂ)', meaning: 'sing' },
        { lang: 'malayalam', text: 'kaanoo (കാണൂ)', meaning: 'see' },
        { lang: 'malayalam', text: 'nilku (നിൽക്കൂ)', meaning: 'stay' },
        { lang: 'malayalam', text: 'sneham (സ്നേഹം)', meaning: 'love' },
        { lang: 'hindi_urdu', text: 'aa (आ / آ)', meaning: 'come' },
        { lang: 'hindi_urdu', text: 'ishq (عشق / इश्क़)', meaning: 'love' },
        { lang: 'hindi_urdu', text: 'dil (دل / दिल)', meaning: 'heart' },
        { lang: 'hindi_urdu', text: 'raah (راہ / राह)', meaning: 'path' },
        { lang: 'hindi_urdu', text: 'zindagi (زندگی / ज़िंदगी)', meaning: 'life' },
        { lang: 'tamil', text: 'vaa (வா)', meaning: 'come' },
        { lang: 'tamil', text: 'paadu (பாடு)', meaning: 'sing' },
        { lang: 'english', text: 'come', meaning: 'refrain imperative' },
        { lang: 'english', text: 'stay', meaning: 'refrain imperative' },
        { lang: 'english', text: 'forever', meaning: 'endless devotion' },
        { lang: 'english', text: 'once more', meaning: 'encore plea' }
    ],

    /* ---------- 6. BEHAR / METER (syllable & matra cycles) ---------- */
    behars: [
        { id: 'doha', name: 'Doha (13+11 matras)', pattern: 'two hemistichs of 13 and 11 matras', note: 'classic couplet meter — read aloud to a metronome' },
        { id: 'chaupai', name: 'Chaupai (16 matras per line)', pattern: 'four lines of 16 matras each', note: 'steady devotional quad' },
        { id: 'hazaj', name: 'Behr-e-Hazaj (ghazal)', pattern: 'mafa-ilun ×4 per hemistich, matched qafiya + radif in every sher', note: 'if you stumble reading it, the singer will stumble' },
        { id: 'raml', name: 'Behr-e-Raml (ghazal)', pattern: 'fa-i-la-tun ×4 per hemistich', note: 'elegant classical ghazal flow' },
        { id: 'malayalam_odam', name: 'Malayalam odam (12 syllables)', pattern: 'lines of 12 syllables with a fixed beat placement', note: 'clap the cycle while reading' },
        { id: 'free_11', name: 'Free verse (4 × 11 syllables)', pattern: 'four lines of 11 syllables, flexible caesura', note: 'contemporary Indian sing-song meter' },
        { id: 'trap_8', name: 'Trap bars (8 syllables)', pattern: 'short punchy lines of 8 syllables over a looping 808', note: 'leave space for ad-libs between bars' },
        { id: 'mappila_double', name: 'Mappila double cycle', pattern: 'two 8-beat phrases answering each other', note: 'call and response duff accompaniment' }
    ],

    /* ---------- 7. HINDUSTANI LEXICON (Sanskritized Hindi ↔ Urdu) ---------- */
    hindustaniLexicon: [
        { desi: 'Dil', urdu: 'Qalb', meaning: 'heart' },
        { desi: 'Pyaar', urdu: 'Ishq', meaning: 'love' },
        { desi: 'Jeevan', urdu: 'Zindagi', meaning: 'life' },
        { desi: 'Swapna', urdu: 'Khwaab', meaning: 'dream' },
        { desi: 'Raat', urdu: 'Shab', meaning: 'night' },
        { desi: 'Geet', urdu: 'Naghma', meaning: 'song' },
        { desi: 'Dukh', urdu: 'Gham', meaning: 'sorrow' },
        { desi: 'Sandesh', urdu: 'Payam', meaning: 'message' },
        { desi: 'Aandhi', urdu: 'Toofaan', meaning: 'storm' },
        { desi: 'Pyaas', urdu: 'Shauq', meaning: 'longing' },
        { desi: 'Roop', urdu: 'Husn', meaning: 'beauty' },
        { desi: 'Aag', urdu: 'Shola', meaning: 'fire / flame' }
    ],

    /* ---------- 8. GLOBAL ELECTRONIC GENRES & SUBGENRES ---------- */
    globalGenres: [
        { id: 'dub', name: 'Dub', family: 'Global Electronic', era: '1970s-present' },
        { id: 'dubstep', name: 'Dubstep', family: 'Global Electronic', era: '1990s-present' },
        { id: 'techno', name: 'Techno', family: 'Global Electronic', era: '1980s-present' },
        { id: 'club', name: 'Club', family: 'Global Electronic', era: '1980s-present' },
        { id: 'house', name: 'House', family: 'Global Electronic', era: '1980s-present' },
        { id: 'edm', name: 'EDM', family: 'Global Electronic', era: '2000s-present' },
        { id: 'cyberpunk', name: 'Cyberpunk / Synthwave', family: 'Global Electronic', era: '2000s-present' },
        { id: 'trap', name: 'Trap', family: 'Global Electronic', era: '1990s-present' },
        { id: 'dnb', name: 'Drum & Bass', family: 'Global Electronic', era: '1990s-present' },
        { id: 'trance', name: 'Trance', family: 'Global Electronic', era: '1990s-present' },
        { id: 'breakbeat', name: 'Breakbeat', family: 'Global Electronic', era: '1980s-present' },
        { id: 'future_bass', name: 'Future Bass', family: 'Global Electronic', era: '2010s-present' },
        { id: 'hardstyle', name: 'Hardstyle', family: 'Global Electronic', era: '1990s-present' },
        { id: 'electro', name: 'Electro', family: 'Global Electronic', era: '1980s-present' },
        { id: 'uk_garage', name: 'UK Garage', family: 'Global Electronic', era: '1990s-present' },
        { id: 'grime', name: 'Grime', family: 'Global Electronic', era: '2000s-present' },
        { id: 'psytrance', name: 'Psytrance', family: 'Global Electronic', era: '1990s-present' },
        { id: 'ambient_techno', name: 'Ambient Techno', family: 'Global Electronic', era: '1990s-present' },
        { id: 'bassline', name: 'Bassline', family: 'Global Electronic', era: '1980s-present' },
        { id: 'hiphop', name: 'Hip-Hop', family: 'Global Electronic', era: '1970s-present' }
    ],

    subgenres: [
        'melodic', 'dark', 'dystopian cyberpunk', 'warehouse', 'rooftop', 'monsoon-soaked',
        'backwater', 'temple festival', 'wedding celebration', 'lo-fi', 'hyperpop',
        'cinematic', 'minimal', 'acid', 'progressive', 'deep', 'hard', 'experimental',
        'sunset', 'midnight', 'rain-soaked', 'neon-soul'
    ],

    /* ---------- 9. MODERN STORYTELLING TECHNIQUES ---------- */
    storytelling: [
        { id: 'nonlinear', name: 'Nonlinear timeline', guide: 'memory cuts between present and childhood' },
        { id: 'voicenote', name: 'Voice-note transcripts', guide: 'lyrics shaped as WhatsApp voice notes' },
        { id: 'city_imagery', name: 'Contemporary city imagery', guide: 'metro rides, startup nights, delivery apps' },
        { id: 'monsoon_archive', name: 'Monsoon metaphor archive', guide: 'the Kerala monsoon as an archive of emotions' },
        { id: 'unsent_letter', name: 'Unsent letter to a lover', guide: 'the ghazal as a message never delivered' },
        { id: 'quantified_emotion', name: 'Quantified emotion', guide: 'data metaphors — battery %, read receipts, offline modes' },
        { id: 'night_bus', name: 'Night-bus road narrative', guide: 'a journey home across the state overnight' },
        { id: 'codeswitch_mono', name: 'Code-switched inner monologue', guide: 'Manglish stream of consciousness verses' }
    ],

    /* ---------- 10. SONG STRUCTURES ---------- */
    structures: [
        'verse – pre-chorus – chorus – verse – chorus – bridge – final chorus',
        'ghazal form: matla (both hemistichs rhymed) through maqta (poet signature)',
        'Carnatic kriti form: pallavi – anupallavi – charanam',
        'theyyam ritual call-and-response between lead singer and chorus',
        'Mappila double cycle with duff call and response',
        'double-drop EDM edit: intro – verse – drop – breakdown – second drop',
        '8-bar trap loop with ad-libs and a spoken hook',
        'thumri-style aloha build into a fast filmi chorus'
    ],

    /* ---------- 11. GAMAKA / ORNAMENTATION ---------- */
    gamakas: [
        'meend (smooth glide between notes)',
        'gamaka oscillations on Ni–Dha',
        'komal sparsh (soft touching of komal notes)',
        'khataka (cross-rhythm accent)',
        'murki (fast decorative ornament)',
        'jhoola (pendulum swing on the tonic)',
        'sidechain pump on the drone bed',
        'stutter edit and filter sweep transitions'
    ],

    /* ---------- 12. RULE OF THREE INSTRUMENT POOLS ---------- */
    ruleOfThree: {
        rhythm: ['Chenda', 'Mridangam', '808 Bass', 'Thavil', 'Tabla', 'Dhol', 'Kanjira', 'Ghatam', 'Idakka', 'Pakhawaj', 'Dub Servo Kick', 'Acid 303 Sequence'],
        lead: ['Veena', 'Bansuri', 'Nadaswaram', 'Sitar', 'Sarangi', 'Sarod', 'Carnatic Violin', 'Synth Lead', 'Theremin', 'Santoor', 'Mohan Veena', 'Pungi'],
        bed: ['Tanpura Drone', 'Shruti Box', 'Ambient Pads', 'Sub Bass Drone', 'Harmonium Pad', 'Tape Drone', 'Organ Pad', 'Vinyl Crackle Bed']
    },

    /* ---------- 13. TRACK TITLE POOLS ---------- */
    titles: {
        malayalam: ['Swapnam', 'Virham', 'Raagam', 'Nilavu', 'Monsoon Raagam', 'Kazhcha', 'Thaalam', 'Sneham'],
        hindi_urdu: ['Ishq', 'Qalb', 'Raat', 'Naghma', 'Awaaz', 'Khwaab', 'Shab', 'Dil'],
        tamil: ['Kadhal', 'Ragam', 'Rain', 'Kannu', 'Mazhai'],
        generic: ['Monsoon Static', 'Neon Temple', 'Backwater Dub', 'Raaga 808', 'Midnight Melam', 'Qalb on the 808', 'Nilavu Nights']
    }
};

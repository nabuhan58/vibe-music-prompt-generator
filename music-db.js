/* =========================================================================
   MUSIC_DB — Comprehensive Musicology Taxonomy (28 dimensions)
   RagaFusion Studio — Multilingual AI Music Prompt Generator
   ========================================================================= */

'use strict';

const MUSIC_DB = {

    /* ---------- 1. LANGUAGES / DIALECTS ---------- */
    languages: [
        { id: 'malayalam', name: 'Malayalam', region: 'Kerala', phonetic: 'melodic, syllabic emphasis on vowels' },
        { id: 'tamil', name: 'Tamil', region: 'Tamil Nadu', phonetic: 'rhythmic consonant clusters, retroflex emphasis' },
        { id: 'telugu', name: 'Telugu', region: 'Andhra Pradesh', phonetic: 'rolling r sounds, elongated vowels' },
        { id: 'kannada', name: 'Kannada', region: 'Karnataka', phonetic: 'soft consonants, nasal resonance' },
        { id: 'hindi', name: 'Hindi', region: 'North India', phonetic: 'chest-voice resonance, clear diction' },
        { id: 'bengali', name: 'Bengali', region: 'West Bengal', phonetic: 'nasalized vowels, lyrical flow' },
        { id: 'marathi', name: 'Marathi', region: 'Maharashtra', phonetic: 'guttural textures, rhythmic drive' },
        { id: 'punjabi', name: 'Punjabi', region: 'Punjab', phonetic: 'high energy, throat singing quality' },
        { id: 'gujarati', name: 'Gujarati', region: 'Gujarat', phonetic: 'bright, percussive syllables' },
        { id: 'odia', name: 'Odia', region: 'Odisha', phonetic: 'flowing vowels, temple chant resonance' },
        { id: 'assamese', name: 'Assamese', region: 'Assam', phonetic: 'soft breathy tones, folk melody' },
        { id: 'sanskrit', name: 'Sanskrit (chant)', region: 'Pan-Indian', phonetic: 'monastic chant timbre, long sustained vowels' },
        { id: 'tulu', name: 'Tulu', region: 'Coastal Karnataka', phonetic: 'deep resonant tones' },
        { id: 'beary', name: 'Beary', region: 'Malabar coast', phonetic: 'Arabic-inflected phonetics' },
        { id: 'english', name: 'English', region: 'Global', phonetic: 'clear articulate delivery' },
        { id: 'french', name: 'French', region: 'Global', phonetic: 'smooth legato phrasing' },
        { id: 'spanish', name: 'Spanish', region: 'Global', phonetic: 'rolled r, passionate timbre' },
        { id: 'japanese', name: 'Japanese', region: 'Global', phonetic: 'soft consonants, pitch accent' },
        { id: 'korean', name: 'Korean', region: 'Global', phonetic: 'crisp syllables, wide vibrato' },
        { id: 'arabic', name: 'Arabic', region: 'Middle East', phonetic: 'guttural, melismatic runs' },
        { id: 'sinhala', name: 'Sinhala', region: 'Sri Lanka', phonetic: 'rhythmic, island melodic patterns' },
        { id: 'nepali', name: 'Nepali', region: 'Nepal/Himalaya', phonetic: 'mountain folk, flute-like phrasing' },
        { id: 'bhojpuri', name: 'Bhojpuri', region: 'Bihar/East UP', phonetic: 'folky, energetic delivery' },
        { id: 'rajasthani', name: 'Rajasthani', region: 'Rajasthan', phonetic: 'desert folk, sarangi-like timbre' },
        { id: 'kashmiri', name: 'Kashmiri', region: 'Kashmir', phonetic: 'sufiana, santoor resonance' },
        { id: 'instrumental', name: 'Instrumental (no vocables)', region: 'Global', phonetic: 'none — pure instrumentation' }
    ],

    /* ---------- 2. REGIONS / ORIGINS ---------- */
    regions: [
        { id: 'kerala', name: 'Kerala', subregion: 'South India', character: 'temple music heritage, backwater ambient textures' },
        { id: 'malabar', name: 'Malabar', subregion: 'North Kerala', character: 'Arabic-Persian musical influence, Mappila traditions' },
        { id: 'tamil_nadu', name: 'Tamil Nadu', subregion: 'South India', character: 'Carnatic classical roots, temple rhythms' },
        { id: 'karnataka', name: 'Karnataka', subregion: 'South India', character: 'Hindustani-Carnatic fusion, soil-based rhythms' },
        { id: 'andhra', name: 'Andhra Pradesh', subregion: 'South India', character: 'folk-drama traditions, energetic rhythms' },
        { id: 'punjab', name: 'Punjab', subregion: 'North India', character: 'bhangra energy, dhol drumming' },
        { id: 'rajasthan', name: 'Rajasthan', subregion: 'North West India', character: 'desert folk, sarangi melodies' },
        { id: 'bengal', name: 'Bengal', subregion: 'East India', character: 'baul folk, flute-based melodies' },
        { id: 'kashmir', name: 'Kashmir', subregion: 'North India', character: 'sufiana music, santoor textures' },
        { id: 'assam', name: 'Assam', subregion: 'North East India', character: 'bihu rhythms, bamboo flute' },
        { id: 'goa', name: 'Goa', subregion: 'West Coast', character: 'Portuguese-Indian fusion, fado influence' },
        { id: 'coastal_karnataka', name: 'Coastal Karnataka', subregion: 'West Coast', character: 'Yakshagana theatre music' },
        { id: 'sri_lankan_tamil', name: 'Sri Lankan Tamil', subregion: 'Indian Ocean', character: 'island rhythms, sea shanty influence' },
        { id: 'maldives', name: 'Maldives', subregion: 'Indian Ocean', character: 'bodu beru drumming, oceanic rhythms' },
        { id: 'west_africa', name: 'West Africa', subregion: 'Global', character: 'polyrhythms, kora and talking drum' },
        { id: 'brazil', name: 'Brazil', subregion: 'Global', character: 'samba, bossa nova, berimbau' },
        { id: 'iran', name: 'Persia / Iran', subregion: 'Middle East', character: 'maqam systems, tombak rhythms' },
        { id: 'scotland', name: 'Scotland', subregion: 'Europe', character: 'bagpipe drones, reel rhythms' },
        { id: 'ireland', name: 'Ireland', subregion: 'Europe', character: 'tin whistle, jigs and reels' },
        { id: 'japan', name: 'Japan', subregion: 'East Asia', character: 'pentatonic scales, koto textures' }
    ],

    /* ---------- 3. GENRES ---------- */
    genres: [
        { id: 'carnatic', name: 'Carnatic Classical', family: 'Indian Classical', era: 'timeless' },
        { id: 'hindustani', name: 'Hindustani Classical', family: 'Indian Classical', era: 'timeless' },
        { id: 'filmi', name: 'Indian Filmi', family: 'Indian Popular', era: '1950s-2020s' },
        { id: 'indian_folk', name: 'Indian Folk', family: 'Indian Folk', era: 'timeless' },
        { id: 'mappila', name: 'Mappila Songs', family: 'Kerala/Malabar', era: 'timeless' },
        { id: 'theyyam', name: 'Theyyam Ritual Music', family: 'Kerala Ritual', era: 'timeless' },
        { id: 'oppa', name: 'Oppana', family: 'Malabar Celebration', era: 'timeless' },
        { id: 'bhangra', name: 'Bhangra', family: 'Punjabi Folk', era: '1980s-present' },
        { id: 'qawwali', name: 'Qawwali', family: 'Sufi Devotional', era: '13th century-present' },
        { id: 'ghazal', name: 'Ghazal', family: 'Classical Poetry Music', era: '16th century-present' },
        { id: 'thumri', name: 'Thumri', family: 'Hindustani Semi-Classical', era: '18th century-present' },
        { id: 'dappu', name: 'Dappu / Folk Drum', family: 'Kerala Folk', era: 'timeless' },
        { id: 'padayani', name: 'Padayani Ritual', family: 'Kerala Ritual', era: 'timeless' },
        { id: 'pulavan', name: 'Pulavan Paatu', family: 'Kerala Folk', era: 'timeless' },
        { id: 'onattukara', name: 'Onattukara Komthi', family: 'Kerala Folk', era: 'timeless' },
        { id: 'jazz', name: 'Jazz', family: 'Global', era: '1920s-present' },
        { id: 'blues', name: 'Blues', family: 'Global', era: '1860s-present' },
        { id: 'rock', name: 'Rock', family: 'Global', era: '1950s-present' },
        { id: 'electronic', name: 'Electronic / EDM', family: 'Global', era: '1980s-present' },
        { id: 'ambient', name: 'Ambient', family: 'Global', era: '1970s-present' },
        { id: 'cinematic', name: 'Cinematic Orchestral', family: 'Global', era: '1900s-present' },
        { id: 'lofi', name: 'Lo-Fi Hip Hop', family: 'Global', era: '2000s-present' },
        { id: 'reggae', name: 'Reggae', family: 'Global', era: '1960s-present' },
        { id: 'metal', name: 'Heavy Metal', family: 'Global', era: '1970s-present' },
        { id: 'country', name: 'Country / Americana', family: 'Global', era: '1920s-present' },
        { id: 'kpop', name: 'K-Pop', family: 'Global Pop', era: '1990s-present' },
        { id: 'afrobeats', name: 'Afrobeats', family: 'Global', era: '2000s-present' },
        { id: 'baul', name: 'Baul Folk', family: 'Bengali Folk', era: 'timeless' },
        { id: 'kathakali_music', name: 'Kathakali Music', family: 'Kerala Classical', era: 'timeless' },
        { id: 'yakshagana', name: 'Yakshagana', family: 'Coastal Karnataka', era: 'timeless' },
        { id: 'bhajan', name: 'Bhajan / Kirtan', family: 'Devotional', era: 'timeless' },
        { id: 'sufi_fusion', name: 'Sufi Fusion', family: 'Contemporary Sufi', era: '2000s-present' },
        { id: 'indie_indian', name: 'Indie Indian', family: 'Indian Independent', era: '2010s-present' },
        { id: 'dhol_tash', name: 'Dhol Tash', family: 'Maharashtrian Folk', era: 'timeless' },
        { id: 'lavani', name: 'Lavani', family: 'Maharashtrian Folk', era: 'timeless' }
    ],

    /* ---------- 4. MOODS & EMOTIONAL DESCRIPTORS ---------- */
    moods: [
        'serene', 'meditative', 'ecstatic', 'melancholic', 'joyful', 'romantic',
        'mystical', 'energy-filled', 'nostalgic', 'dreamy', 'intense', 'playful',
        'solemn', 'celebratory', 'contemplative', 'passionate', 'ethereal',
        'grounded', 'trance-like', 'fiery', 'tender', 'majestic', 'intimate',
        'epic', 'whimsical', 'haunting', 'uplifting', 'brooding', 'radiant',
        'sacred', 'playful-childlike', 'defiant', 'yearning', 'serene-mystical'
    ],

    /* ---------- 5. INDIAN & KERALA INSTRUMENTS ---------- */
    indianInstruments: [
        { id: 'veena', name: 'Veena', family: 'string', ragas: 'all Carnatic ragas' },
        { id: 'violin', name: 'Violin (Carnatic style)', family: 'string', ragas: 'all Carnatic ragas' },
        { id: 'mridangam', name: 'Mridangam', family: 'percussion', talas: 'all Carnatic talas' },
        { id: 'ghatam', name: 'Ghatam (clay pot)', family: 'percussion', talas: 'all Carnatic talas' },
        { id: 'kanjira', name: 'Kanjira', family: 'percussion', talas: 'all Carnatic talas' },
        { id: 'morsing', name: 'Morsing (jaw harp)', family: 'percussion', talas: 'any' },
        { id: 'nadaswaram', name: 'Nadaswaram', family: 'wind', ragas: 'carnatic, folk' },
        { id: 'thavil', name: 'Thavil', family: 'percussion', talas: 'carnatic temple talas' },
        { id: 'idakka', name: 'Idakka', family: 'percussion', talas: 'theyyam, pooram' },
        { id: 'chenda', name: 'Chenda', family: 'percussion', talas: 'kerala temple, theyyam' },
        { id: 'ilathalam', name: 'Ilathalam (cymbals)', family: 'percussion', talas: 'kerala temple' },
        { id: 'edakka', name: 'Edakka', family: 'percussion', talas: 'malabar folk' },
        { id: 'dholak', name: 'Dholak', family: 'percussion', talas: 'hindustani, filmi' },
        { id: 'tabla', name: 'Tabla', family: 'percussion', talas: 'hindustani talas' },
        { id: 'pakhawaj', name: 'Pakhawaj', family: 'percussion', talas: 'dhrupad, khayal' },
        { id: 'sarangi', name: 'Sarangi', family: 'string', ragas: 'hindustani ragas' },
        { id: 'sitar', name: 'Sitar', family: 'string', ragas: 'hindustani ragas' },
        { id: 'sarod', name: 'Sarod', family: 'string', ragas: 'hindustani ragas' },
        { id: 'santoor', name: 'Santoor', family: 'string', ragas: 'kashmiri, hindustani' },
        { id: 'esraj', name: 'Esraj', family: 'string', ragas: 'bengali, hindustani' },
        { id: 'bansuri', name: 'Bansuri (bamboo flute)', family: 'wind', ragas: 'all indian ragas' },
        { id: 'shehnai', name: 'Shehnai', family: 'wind', ragas: 'hindustani, wedding music' },
        { id: 'harmonium', name: 'Harmonium', family: 'keyboard', ragas: 'all indian ragas' },
        { id: 'tanpura', name: 'Tanpura', family: 'drone', ragas: 'all indian ragas' },
        { id: 'swarmandal', name: 'Swarmandal (harp)', family: 'string', ragas: 'hindustani' },
        { id: 'gotuvadyam', name: 'Gotuvadyam', family: 'percussion', talas: 'kerala temple' },
        { id: 'kuzhal', name: 'Kuzhal (kerala flute)', family: 'wind', ragas: 'kerala folk' },
        { id: 'thalam', name: 'Thalam (kerala cymbals)', family: 'percussion', talas: 'kerala temple' },
        { id: 'rudra_veena', name: 'Rudra Veena', family: 'string', ragas: 'hindustani, dhrupad' },
        { id: 'chitraveena', name: 'Chitra Veena', family: 'string', ragas: 'carnatic slide veena' },
        { id: 'ektara', name: 'Ektara', family: 'string', ragas: 'baul folk, one-string drone' },
        { id: 'dotara', name: 'Dotara', family: 'string', ragas: 'bengali folk, two-string' },
        { id: 'duggi', name: 'Duggi', family: 'percussion', talas: 'bengali baul folk' },
        { id: 'khartal', name: 'Khartal', family: 'percussion', talas: 'rajasthan folk, wooden clappers' },
        { id: 'daphli', name: 'Daphli (frame drum)', family: 'percussion', talas: 'rajasthan, gujarat folk' },
        { id: 'chang', name: 'Chang', family: 'percussion', talas: 'kerala theyyam ritual' },
        { id: 'm_addalam', name: 'Maddalam', family: 'percussion', talas: 'kerala temple, kathakali' },
        { id: 'thappu', name: 'Thappu (kerala drum)', family: 'percussion', talas: 'kerala folk, theyyam' }
    ],

    /* ---------- 6. GLOBAL ACOUSTIC & ELECTRONIC ---------- */
    globalInstruments: [
        { id: 'acoustic_guitar', name: 'Acoustic Guitar', family: 'string' },
        { id: 'electric_guitar', name: 'Electric Guitar', family: 'string' },
        { id: 'bass_guitar', name: 'Bass Guitar', family: 'string' },
        { id: 'piano', name: 'Piano', family: 'keyboard' },
        { id: 'synth_pad', name: 'Synth Pad', family: 'electronic' },
        { id: 'synth_lead', name: 'Synth Lead', family: 'electronic' },
        { id: 'drum_machine', name: 'Drum Machine', family: 'electronic' },
        { id: '808', name: '808 Bass', family: 'electronic' },
        { id: 'strings_ensemble', name: 'String Ensemble', family: 'orchestral' },
        { id: 'brass_section', name: 'Brass Section', family: 'orchestral' },
        { id: 'woodwinds', name: 'Woodwinds', family: 'orchestral' },
        { id: 'harpsichord', name: 'Harpsichord', family: 'keyboard' },
        { id: 'celesta', name: 'Celesta', family: 'keyboard' },
        { id: 'glockenspiel', name: 'Glockenspiel', family: 'percussion' },
        { id: 'xylophone', name: 'Xylophone', family: 'percussion' },
        { id: 'vibraphone', name: 'Vibraphone', family: 'percussion' },
        { id: 'bagpipes', name: 'Bagpipes', family: 'wind' },
        { id: 'accordion', name: 'Accordion', family: 'keyboard' },
        { id: 'banjo', name: 'Banjo', family: 'string' },
        { id: 'mandolin', name: 'Mandolin', family: 'string' },
        { id: 'dobro', name: 'Dobro (resonator guitar)', family: 'string' },
        { id: 'theremin', name: 'Theremin', family: 'electronic' },
        { id: 'omnichord', name: 'Omnichord', family: 'electronic' },
        { id: 'tape_effects', name: 'Tape Effects', family: 'electronic' },
        { id: 'vinyl_crackle', name: 'Vinyl Crackle', family: 'electronic' }
    ],

    /* ---------- 7. TEMPO & BPM ---------- */
    tempos: [
        { id: 'largo', name: 'Largo', bpm: [40, 60], character: 'very slow, majestic' },
        { id: 'adagio', name: 'Adagio', bpm: [66, 76], character: 'slow, serene' },
        { id: 'andante', name: 'Andante', bpm: [76, 108], character: 'walking pace' },
        { id: 'moderato', name: 'Moderato', bpm: [108, 120], character: 'moderate' },
        { id: 'allegro', name: 'Allegro', bpm: [120, 156], character: 'fast, lively' },
        { id: 'presto', name: 'Presto', bpm: [168, 200], character: 'very fast' },
        { id: 'bpm_60_70', name: '60-70 BPM (slow burn)', bpm: [60, 70], character: 'hypnotic slow groove' },
        { id: 'bpm_70_85', name: '70-85 BPM (mid-tempo)', bpm: [70, 85], character: 'laid-back groove' },
        { id: 'bpm_85_100', name: '85-100 BPM (groove)', bpm: [85, 100], character: 'steady groove' },
        { id: 'bpm_100_115', name: '100-115 BPM (upbeat)', bpm: [100, 115], character: 'energetic' },
        { id: 'bpm_115_130', name: '115-130 BPM (dance)', bpm: [115, 130], character: 'dance floor' },
        { id: 'bpm_130_150', name: '130-150 BPM (high energy)', bpm: [130, 150], character: 'intense energy' },
        { id: 'bpm_150_plus', name: '150+ BPM (frantic)', bpm: [150, 200], character: 'frantic, intense' }
    ],

    /* ---------- 8. KEYS ---------- */
    keys: [
        'C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B',
        'C minor', 'C# minor', 'D minor', 'D# minor', 'E minor', 'F minor',
        'F# minor', 'G minor', 'G# minor', 'A minor', 'A# minor', 'B minor'
    ],

    /* ---------- 9. SCALES ---------- */
    scales: [
        { id: 'major', name: 'Major (Ionian)', notes: 'C D E F G A B' },
        { id: 'minor', name: 'Natural Minor (Aeolian)', notes: 'C D Eb F G Ab Bb' },
        { id: 'harmonic_minor', name: 'Harmonic Minor', notes: 'C D Eb F G Ab B' },
        { id: 'melodic_minor', name: 'Melodic Minor', notes: 'C D Eb F G A B' },
        { id: 'dorian', name: 'Dorian', notes: 'C D Eb F G A Bb' },
        { id: 'phrygian', name: 'Phrygian', notes: 'C Db Eb F G Ab Bb' },
        { id: 'lydian', name: 'Lydian', notes: 'C D E F# G A B' },
        { id: 'mixolydian', name: 'Mixolydian', notes: 'C D E F G A Bb' },
        { id: 'locrian', name: 'Locrian', notes: 'C Db Eb F Gb Ab Bb' },
        { id: 'pentatonic_major', name: 'Major Pentatonic', notes: 'C D E G A' },
        { id: 'pentatonic_minor', name: 'Minor Pentatonic', notes: 'C Eb F G Bb' },
        { id: 'blues', name: 'Blues Scale', notes: 'C Eb F F# G Bb' },
        { id: 'whole_tone', name: 'Whole Tone', notes: 'C D E F# G# A#' },
        { id: 'diminished', name: 'Diminished (Octatonic)', notes: 'C D Eb F Gb Ab A B' }
    ],

    /* ---------- 10. RAGAS (with Arohana/Avarohana) ---------- */
    ragas: [
        {
            id: 'mohanam', name: 'Mohanam', type: 'carnatic',
            arohana: 'S R2 G3 P N3 S\'', avarohana: 'S\' N3 P G3 R2 S',
            notes: 'S R2 G3 P N3', character: 'pentatonic, bright, devotional',
            phrases: ['S R2 G3', 'G3 P N3 S\'', 'N3 P G3 R2 S'],
            timeTheor: 'any time', mood: 'devotional, peaceful'
        },
        {
            id: 'shankarabharanam', name: 'Shankarabharanam', type: 'carnatic',
            arohana: 'S R2 G3 P N3 S\'', avarohana: 'S\' N3 D2 P M1 G3 R2 S',
            notes: 'S R2 G3 P M1 D2 N3', character: 'major-scale equivalent, majestic',
            phrases: ['S R2 G3 P', 'P M1 G3 R2', 'D2 P M1 G3'],
            timeTheor: 'any time', mood: 'majestic, divine'
        },
        {
            id: 'kalyani', name: 'Kalyani', type: 'carnatic',
            arohana: 'S R2 G3 P M2 D2 N3 S\'', avarohana: 'S\' N3 D2 P M2 G3 R2 S',
            notes: 'S R2 G3 P M2 D2 N3', character: 'lydian equivalent, divine',
            phrases: ['S R2 G3 P M2', 'M2 D2 N3 S\'', 'N3 D2 P M2 G3'],
            timeTheor: 'any time', mood: 'auspicious, grand'
        },
        {
            id: 'bhairavi', name: 'Bhairavi', type: 'carnatic',
            arohana: 'S R1 G2 M1 P D1 N2 S\'', avarohana: 'S\' N2 D1 P M1 G2 R1 S',
            notes: 'S R1 G2 M1 P D1 N2', character: 'all flat notes except Sa Pa, mourning',
            phrases: ['S R1 G2', 'G2 M1 P D1', 'N2 S\' N2 D1'],
            timeTheor: 'early morning', mood: 'devotional sorrow, compassion'
        },
        {
            id: 'kapi', name: 'Kapi', type: 'carnatic',
            arohana: 'S R1 G3 P N2 S\'', avarohana: 'S\' N2 D1 P M1 G3 R1 S',
            notes: 'S R1 G3 M1 P D1 N2', character: 'pentatonic with komal notes, sentimental',
            phrases: ['S R1 G3 P', 'P M1 G3 R1', 'D1 P M1 G3'],
            timeTheor: 'evening', mood: 'longing, romantic'
        },
        {
            id: 'himiri', name: 'Himsaghana', type: 'carnatic',
            arohana: 'S R1 G3 P N2 S\'', avarohana: 'S\' N2 P G3 R1 S',
            notes: 'S R1 G3 P N2', character: 'pentatonic, energetic',
            phrases: ['S R1 G3 P N2', 'N2 P G3 R1 S'],
            timeTheor: 'any time', mood: 'energetic, dance-like'
        },
        {
            id: 'yaman', name: 'Yaman (Kalyan)', type: 'hindustani',
            arohana: 'N R G M# D N S', avarohana: 'S N D P M# G R S',
            notes: 'S R G M# P D N', character: 'evening raga, teevra Ma, royal',
            phrases: ['N R G M#', 'M# P D N', 'D P M# G R'],
            timeTheor: '6-9 PM', mood: 'royal, serene evening'
        },
        {
            id: 'bhairava', name: 'Bhairava', type: 'hindustani',
            arohana: 'S r G M P d N S', avarohana: 'S N d P M G r S',
            notes: 'S r G M P d N', character: 'dawn raga, komal Re and Dha',
            phrases: ['S r G M', 'M P d N', 'N S r G'],
            timeTheor: '4-7 AM', mood: 'austere, morning devotion'
        },
        {
            id: 'multani', name: 'Multani', type: 'hindustani',
            arohana: 'S m G M d N S', avarohana: 'S N d P M G m S',
            notes: 'S m G M P d N', character: 'both Ma notes, monsoon raga',
            phrases: ['S m G M', 'M P d N', 'd P M G m'],
            timeTheor: 'monsoon season', mood: 'longing, rain-soaked'
        },
        {
            id: 'todi', name: 'Todi', type: 'hindustani',
            arohana: 'S r g M# D N S', avarohana: 'S N D P M# g r S',
            notes: 'S r g M# P D N', character: 'intense, dramatic, teevra Ma',
            phrases: ['S r g M#', 'M# P D N', 'N D P M# g'],
            timeTheor: 'late morning', mood: 'dramatic, intense'
        },
        {
            id: 'puriya', name: 'Puriya Dhanashri', type: 'hindustani',
            arohana: 'N r G M# D N S', avarohana: 'S N D P M# G r S',
            notes: 'S r G M# P D N', character: 'complex, meditation-inducing',
            phrases: ['N r G M#', 'M# D N S', 'N D P M# G'],
            timeTheor: 'evening', mood: 'mystical, introspective'
        },
        {
            id: 'desh', name: 'Desh', type: 'hindustani',
            arohana: 'S R m P N S', avarohana: 'S N P m G R S',
            notes: 'S R G m P D N', character: 'monsoon raga, komal Ma',
            phrases: ['S R m P', 'P m G R', 'N P m G'],
            timeTheor: 'monsoon', mood: 'yearning, rain memories'
        },
        {
            id: 'bhoopali', name: 'Bhoopali', type: 'hindustani',
            arohana: 'S R G P D S', avarohana: 'S D P G R S',
            notes: 'S R G P D', character: 'pentatonic, folk-like, simple',
            phrases: ['S R G P', 'G P D S', 'D P G R'],
            timeTheor: 'any time', mood: 'simple, folk, rural'
        },
        {
            id: 'jhinjhoti', name: 'Jhinjhoti', type: 'hindustani',
            arohana: 'S R g M P d N S', avarohana: 'S N d P M g R S',
            notes: 'S R g M P d N', character: 'pathos, komal Ga and Dha',
            phrases: ['S R g M', 'M P d N', 'd P M g R'],
            timeTheor: 'afternoon', mood: 'pathos, emotional depth'
        },
        {
            id: 'gauda', name: 'Gauda Sarang', type: 'hindustani',
            arohana: 'S R M P N S', avarohana: 'S N D P M G R S',
            notes: 'S R G M P D N', character: 'monsoon, komal Ma and Dha',
            phrases: ['S R M P', 'P M G R', 'N D P M'],
            timeTheor: 'monsoon', mood: 'rainy melancholy'
        },
        {
            id: 'madhyamavati', name: 'Madhyamavati', type: 'carnatic',
            arohana: 'S R2 G3 P M1 N3 S\'', avarohana: 'S\' N3 D2 P M1 G3 R2 S',
            notes: 'S R2 G3 P M1 D2 N3', character: 'carnatic ragam with shuddha Ma, devotional',
            phrases: ['S R2 G3 P', 'P M1 G3 R2', 'M1 P D2 N3'],
            timeTheor: 'any time', mood: 'devotional, peaceful'
        },
        {
            id: 'hindolam', name: 'Hindolam', type: 'carnatic',
            arohana: 'S G2 M1 D2 N2 S\'', avarohana: 'S\' N2 D2 M1 G2 S',
            notes: 'S G2 M1 D2 N2', character: 'pentatonic, spring raga, playful',
            phrases: ['S G2 M1 D2', 'D2 M1 G2 S', 'N2 S\' N2 D2'],
            timeTheor: 'spring season', mood: 'playful, spring-like'
        },
        {
            id: 'natabhairavi', name: 'Natabhairavi', type: 'carnatic',
            arohana: 'S R2 G2 M1 P D1 N2 S\'', avarohana: 'S\' N2 D1 P M1 G2 R2 S',
            notes: 'S R2 G2 M1 P D1 N2', character: 'natural minor equivalent, emotional depth',
            phrases: ['S R2 G2 M1', 'M1 P D1 N2', 'N2 S\' N2 D1'],
            timeTheor: 'any time', mood: 'emotional, deep pathos'
        },
        {
            id: 'sahana', name: 'Sahana', type: 'carnatic',
            arohana: 'S R1 G3 M1 P N2 S\'', avarohana: 'S\' N2 D1 P M1 G3 R1 S',
            notes: 'S R1 G3 M1 P D1 N2', character: 'komal Re, devotional evening raga',
            phrases: ['S R1 G3 M1', 'M1 P N2 S\'', 'D1 P M1 G3'],
            timeTheor: 'evening', mood: 'devotional, evening peace'
        },
        {
            id: 'charukeshi', name: 'Charukeshi', type: 'carnatic',
            arohana: 'S R2 G3 M1 P D1 N2 S\'', avarohana: 'S\' N2 D1 P M1 G3 R2 S',
            notes: 'S R2 G3 M1 P D1 N2', character: 'major scale with komal Dha, romantic',
            phrases: ['S R2 G3 M1', 'M1 P D1 N2', 'N2 S\' N2 D1'],
            timeTheor: 'any time', mood: 'romantic, gentle'
        },
        {
            id: 'darbari', name: 'Darbari Kanada', type: 'hindustani',
            arohana: 'S r G M P d N S', avarohana: 'S N D P M G r S',
            notes: 'S r G M P D N', character: 'court raga, komal Re and Dha, majestic',
            phrases: ['S r G M P', 'P M G r S', 'N D P M G'],
            timeTheor: 'late night', mood: 'majestic, courtly'
        },
        {
            id: 'malhar', name: 'Malhar (Megh Malhar)', type: 'hindustani',
            arohana: 'S R M P N S', avarohana: 'S N D P M G R S',
            notes: 'S R G M P D N', character: 'rain-called raga, komal Ma, monsoon summoning',
            phrases: ['S R M P N', 'N P M G R', 'D P M G R'],
            timeTheor: 'monsoon', mood: 'rain-summoning, earthy'
        }
    ],

    /* ---------- 11. TALAS (Indian Rhythmic Cycles) ---------- */
    talas: [
        { id: 'adi', name: 'Adi Tala', beats: 8, subdivision: '4+4', description: 'the most common Carnatic tala', feel: 'steady, balanced' },
        { id: 'rupaka', name: 'Rupaka Tala', beats: 6, subdivision: '3+3', description: 'start with beat on sam', feel: 'flowing' },
        { id: 'misra_chapu', name: 'Misra Chapu', beats: 7, subdivision: '4+3', description: 'asymmetric, interesting', feel: 'syncopated' },
        { id: 'khanda_chapu', name: 'Khanda Chapu', beats: 5, subdivision: '3+2', description: 'irregular, folk-like', feel: 'dance-like' },
        { id: 'tisra_triputa', name: 'Tisra Triputa', beats: 7, subdivision: '4+3', description: 'complex carnatic', feel: 'intricate' },
        { id: 'teenta', name: 'Teenta (Ektala)', beats: 12, subdivision: '4+4+4', description: 'extended cycle', feel: 'hypnotic' },
        { id: 'jhampa', name: 'Jhampa Tala', beats: 10, subdivision: '2+2+6', description: 'asymmetric with pause', feel: 'pause-driven' },
        { id: 'eka', name: 'Eka Tala', beats: 12, subdivision: '4+4+4', description: 'slow, meditative', feel: 'meditative' },
        { id: 'khanchayati', name: 'Khanchayati', beats: 9, subdivision: '5+4', description: 'kerala temple rhythm', feel: 'ritualistic' },
        { id: 'dimri', name: 'Dimri (kerala)', beats: 8, subdivision: '4+4', description: 'kerala temple percussion', feel: 'temple festival' },
        { id: 'melam', name: 'Melam (kerala)', beats: 16, subdivision: '4+4+4+4', description: 'kerala temple ensemble rhythm', feel: 'grand procession' },
        { id: 'panchari', name: 'Panchari Melam', beats: 20, subdivision: '5+5+5+5', description: 'kerala temple five-beat cycle', feel: 'ceremonial' },
        { id: 'ekadasam', name: 'Ekadasam', beats: 11, subdivision: '6+5', description: 'kerala temple eleven beat', feel: 'processional' },
        { id: 'naiba', name: 'Naiba', beats: 9, subdivision: '5+4', description: 'south indian folk', feel: 'folk dance' },
        { id: 'adal', name: 'Adal (malabar)', beats: 8, subdivision: '4+4', description: 'malabar folk rhythm', feel: 'coastal folk' },
        { id: 'oppana_beat', name: 'Oppana Beat', beats: 6, subdivision: '3+3', description: 'malabar wedding rhythm', feel: 'celebratory circle' },
        { id: 'duff_mappila', name: 'Duff Mappila', beats: 8, subdivision: '4+4', description: 'mappila song accompaniment', feel: 'arabic-influenced' },
        { id: 'teen_tala', name: 'Teen Tala (Hindustani)', beats: 16, subdivision: '4+4+4+4', description: 'the most common hindustani tala', feel: 'classical hindustani' },
        { id: 'ektal_h', name: 'Ektal (Hindustani)', beats: 12, subdivision: '2+2+2+2+2+2', description: 'hindustani twelve beat', feel: 'slow classical' },
        { id: 'jhaptal', name: 'Jhaptal', beats: 10, subdivision: '2+3+2+3', description: 'hindustani ten beat', feel: 'asymmetric classical' },
        { id: 'rupak_h', name: 'Rupak (Hindustani)', beats: 7, subdivision: '3+2+2', description: 'hindustani seven beat', feel: 'flowing classical' },
        { id: 'dadra', name: 'Dadra', beats: 6, subdivision: '3+3', description: 'light hindustani tala', feel: 'semi-classical, thumri' },
        { id: 'keherwa', name: 'Keherwa', beats: 8, subdivision: '4+4', description: 'folk hindustani', feel: 'folk, filmi' },
        { id: 'addha', name: 'Addha', beats: 8, subdivision: '4+4', description: 'light classical', feel: 'ghazal, thumri' },
        { id: 'sultaani', name: 'Sultaani', beats: 14, subdivision: '7+7', description: 'complex hindustani', feel: 'intricate' },
        { id: 'brahma', name: 'Brahma (kerala)', beats: 8, subdivision: '4+4', description: 'kerala temple brahma', feel: 'sacred procession' },
        { id: 'vishnu', name: 'Vishnu (kerala)', beats: 10, subdivision: '5+5', description: 'kerala temple vishnu', feel: 'devotional' },
        { id: 'shiva', name: 'Shiva (kerala)', beats: 12, subdivision: '4+4+4', description: 'kerala temple shiva', feel: 'intense devotion' }
    ],

    /* ---------- 12. GLOBAL GROOVES ---------- */
    globalGrooves: [
        { id: 'four_on_floor', name: 'Four-on-the-Floor', bpm: '120-130', description: 'kick on every beat', genres: ['edm', 'house', 'dance'] },
        { id: 'boom_bap', name: 'Boom Bap', bpm: '85-95', description: 'classic hip-hop kick-snare', genres: ['hip-hop', 'lofi'] },
        { id: 'trap', name: 'Trap Hi-Hats', bpm: '130-150', description: 'rapid hi-hat rolls', genres: ['trap', 'edm'] },
        { id: 'dnb', name: 'Drum and Bass', bpm: '160-180', description: 'fast breakbeat', genres: ['dnb', 'jungle'] },
        { id: 'dubstep', name: 'Dubstep Half-Time', bpm: '140 (70 felt)', description: 'half-time feel with heavy bass', genres: ['dubstep', 'bass'] },
        { id: 'reggaeton', name: 'Reggaeton Dem Bow', bpm: '90-100', description: 'dembow rhythm', genres: ['reggaeton', 'latin'] },
        { id: 'samba', name: 'Samba Batucada', bpm: '100-120', description: 'brazilian percussion ensemble', genres: ['samba', 'brazil'] },
        { id: 'bossa', name: 'Bossa Nova', bpm: '120-140', description: 'smooth brazilian groove', genres: ['bossa nova', 'jazz'] },
        { id: 'afrobeat', name: 'Afrobeat', bpm: '105-115', description: 'nigerian polyrhythmic groove', genres: ['afrobeats', 'highlife'] },
        { id: 'highlife', name: 'Highlife Guitar', bpm: '110-120', description: 'ghanaian guitar-based', genres: ['highlife', 'afro'] },
        { id: 'dhol', name: 'Dhol Beat (Bhangra)', bpm: '140-160', description: 'punjabi dhol pattern', genres: ['bhangra', 'punjabi'] },
        { id: 'garba', name: 'Garba Beat', bpm: '140-150', description: 'gujarati garba clapping', genres: ['garba', 'gujarati'] },
        { id: 'qawwali_beat', name: 'Qawwali Rhythm', bpm: '100-120', description: 'sufi devotional clapping', genres: ['qawwali', 'sufi'] },
        { id: 'waltz', name: 'Waltz 3/4', bpm: '90-120', description: 'classical waltz feel', genres: ['classical', 'ballroom'] },
        { id: 'swing', name: 'Swing Shuffle', bpm: '120-140', description: 'jazz swing feel', genres: ['jazz', 'swing'] },
        { id: 'halftime', name: 'Half-Time Trap', bpm: '140 (70 felt)', description: 'slow heavy trap', genres: ['trap', 'hip-hop'] },
        { id: 'breakbeat', name: 'Breakbeat', bpm: '160-175', description: 'amen-style break', genres: ['breakbeat', 'jungle'] },
        { id: 'garage', name: 'UK Garage', bpm: '130-140', description: '2-step garage shuffle', genres: ['garage', 'uk'] },
        { id: 'future_bass', name: 'Future Bass', bpm: '140-150', description: 'emotional edm drops', genres: ['future bass', 'edm'] },
        { id: 'vaporwave', name: 'Vaporwave', bpm: '70-90', description: 'slowed nostalgic sample', genres: ['vaporwave', 'chill'] }
    ],

    /* ---------- 13. PRODUCTION TECHNIQUES ---------- */
    production: [
        { id: 'sidechain', name: 'Sidechain Compression', description: 'pumping effect, kick ducking' },
        { id: 'reverb_large', name: 'Large Hall Reverb', description: 'spacious, ambient tail' },
        { id: 'reverb_plate', name: 'Plate Reverb', description: 'bright, metallic tail' },
        { id: 'delay_dot', name: 'Dotted Eighth Delay', description: 'rhythmic echo' },
        { id: 'delay_pingpong', name: 'Ping-Pong Delay', description: 'stereo alternating echo' },
        { id: 'distortion_tape', name: 'Tape Saturation', description: 'warm analog distortion' },
        { id: 'distortion_overdrive', name: 'Tube Overdrive', description: 'guitar amp warmth' },
        { id: 'distortion_fuzz', name: 'Fuzz Distortion', description: 'raw, aggressive' },
        { id: 'chorus_wide', name: 'Wide Chorus', description: 'thick, lush widening' },
        { id: 'flanger', name: 'Flanger', description: 'jet-like sweeping' },
        { id: 'phaser', name: 'Phaser', description: 'swirling modulation' },
        { id: 'bitcrush', name: 'Bitcrusher', description: 'lo-fi digital degradation' },
        { id: 'granular', name: 'Granular Synthesis', description: 'cloud-like textures' },
        { id: 'vocoder', name: 'Vocoder', description: 'robotic talk-box effect' },
        { id: 'autotune', name: 'Hard Autotune', description: 'robotic pitch correction' },
        { id: 'autotune_natural', name: 'Natural Tuning', description: 'subtle pitch correction' },
        { id: 'gated_reverb', name: 'Gated Reverb 80s', description: 'dramatic 80s snare' },
        { id: 'tape_stop', name: 'Tape Stop', description: 'record stopping effect' },
        { id: 'reverse_reverb', name: 'Reverse Reverb', description: 'swell before hit' },
        { id: 'filter_sweep', name: 'Filter Sweep', description: 'opening/closing filter' },
        { id: 'resonance_high', name: 'High Resonance', description: 'accentuated frequencies' },
        { id: 'lofi_warm', name: 'Lo-Fi Warmth', description: 'vintage, imperfect charm' },
        { id: 'cinematic_orchestra', name: 'Cinematic Orchestra', description: 'hollywood style layering' },
        { id: 'spectrum_wide', name: 'Wide Stereo Field', description: 'expansive stereo imaging' },
        { id: 'mono_compat', name: 'Mono Compatible', description: 'checks mono playback' }
    ],

    /* ---------- 14. ERAS & DECADES ---------- */
    eras: [
        { id: 'ancient', name: 'Ancient / Vedic', years: 'before 500 CE', character: 'monophonic chant, natural instruments' },
        { id: 'medieval', name: 'Medieval / Bhakti', years: '500-1500 CE', character: 'devotional, temple-based' },
        { id: 'mughal', name: 'Mughal Era', years: '1500-1800', character: 'persian influence, court music' },
        { id: 'company', name: 'Company Style', years: '1800-1850', character: 'theatre music, colonial fusion' },
        { id: '78rpm', name: '78 RPM Era', years: '1900-1940', character: 'early recordings, gramophone' },
        { id: 'gold_50s', name: 'Golden 50s', years: '1950-1959', character: 'classic filmi, orchestral' },
        { id: 'beat_60s', name: 'Beat 60s', years: '1960-1969', character: 'rock explosion, electric instruments' },
        { id: 'disco_70s', name: 'Disco 70s', years: '1970-1979', character: 'dance floor, synthesizers' },
        { id: 'hiphop_80s', name: 'Hip-Hop 80s', years: '1980-1989', character: 'drum machines, sampling' },
        { id: 'grunge_90s', name: 'Grunge 90s', years: '1990-1999', character: 'raw guitars, alternative' },
        { id: 'edm_2000', name: 'EDM 2000s', years: '2000-2009', character: 'digital production, auto-tune' },
        { id: 'streaming_2010', name: 'Streaming 2010s', years: '2010-2019', character: 'playlist-ready, loud masters' },
        { id: 'tiktok_2020', name: 'TikTok 2020s', years: '2020-present', character: 'short-form, catchy hooks' },
        { id: 'timeless', name: 'Timeless / Classical', years: 'all eras', character: 'traditional, beyond time' }
    ],

    /* ---------- 15. FUSION COMBINATIONS ---------- */
    fusionTypes: [
        { id: 'indo_jazz', name: 'Indo-Jazz Fusion', elements: ['carnatic', 'jazz improvisation'] },
        { id: 'indo_rock', name: 'Indian Rock Fusion', elements: ['ragas', 'electric guitars', 'drums'] },
        { id: 'indo_edm', name: 'Indian EDM Fusion', elements: ['talas', 'four-on-floor', 'synths'] },
        { id: 'indo_hiphop', name: 'Indian Hip-Hop', elements: ['desi rap', 'beats', 'raga samples'] },
        { id: 'kerala_jazz', name: 'Kerala Jazz Fusion', elements: ['malayalam', 'jazz harmony', 'mridangam'] },
        { id: 'malabar_reggae', name: 'Malabar Reggae', elements: ['mappila', 'reggae offbeat', 'edakka'] },
        { id: 'carnatic_metal', name: 'Carnatic Metal', elements: ['ragas', 'distorted guitars', 'blast beats'] },
        { id: 'bhangra_dnb', name: 'Bhangra Drum & Bass', elements: ['dhol', 'dnb breakbeats'] },
        { id: 'qawwali_ambient', name: 'Qawwali Ambient', elements: ['sufi chants', 'drone textures'] },
        { id: 'theyyam_techno', name: 'Theyyam Techno', elements: ['ritual chants', 'techno beats'] },
        { id: 'classical_trap', name: 'Classical Trap', elements: ['ragas', 'trap hi-hats', '808'] },
        { id: 'folk_electronic', name: 'Folk Electronic', elements: ['traditional melodies', 'synth pads'] },
        { id: 'orchestral_808', name: 'Orchestral 808', elements: ['strings', '808 bass', 'epic drums'] },
        { id: 'acoustic_electronic', name: 'Acoustic-Electronic Blend', elements: ['natural instruments', 'electronic textures'] },
        { id: 'ragtime_ragas', name: 'Ragtime-Raga', elements: ['syncopated piano', 'indian scales'] }
    ],

    /* ---------- 16. NEGATIVE PROMPTS / EXCLUSIONS ---------- */
    negativePrompts: [
        'lyrics', 'words', 'singing words', 'vocal melody with lyrics',
        'narrative', 'storytelling through voice', 'poetry', 'spoken word',
        'inaudible', 'muffled', 'low quality', 'distorted audio',
        'clipping', 'digital artifacts', 'noise', 'hiss',
        'monotonous', 'repetitive single note', 'no variation',
        'off-key', 'wrong notes', 'dissonant clashing',
        'bad rhythm', 'timing errors', 'rushed', 'dragging',
        'cheap production', 'amateur recording', 'lo-fi noise floor',
        'computerized vocals', 'obvious editing', 'cut and paste',
        'wrong instrumentation', 'inappropriate instruments',
        'cultural insensitivity', 'stereotypical', 'offensive'
    ],

    /* ---------- 17. MELODY & MOTIF PATTERNS ---------- */
    melodyPatterns: [
        { id: 'ascending_scale', name: 'Ascending Scale Run', description: 'note-by-note upward movement' },
        { id: 'descending_scale', name: 'Descending Scale Run', description: 'note-by-note downward movement' },
        { id: 'arpeggio', name: 'Arpeggiated Chord', description: 'broken chord tones' },
        { id: 'turn_motif', name: 'Turn Motif', description: 'upper-lower neighbor ornament' },
        { id: 'mordent', name: 'Mordent', description: 'rapid main-upper-main' },
        { id: 'trill', name: 'Trill', description: 'rapid alternation of two notes' },
        { id: 'slide_meend', name: 'Meend (Slide)', description: 'smooth pitch glide between notes' },
        { id: 'gamak', name: 'Gamak (Oscillation)', description: 'rapid oscillation around a note' },
        { id: 'murki', name: 'Murki (Rapid run)', description: 'fast ornamental passage' },
        { id: 'kirtan_call', name: 'Kirtan Call-Response', description: 'call and response phrasing' },
        { id: 'repetitive_hook', name: 'Repetitive Hook', description: 'memorable repeated motif' },
        { id: 'evolving_motif', name: 'Evolving Motif', description: 'motif transforms throughout' },
        { id: 'call_response', name: 'Call and Response', description: 'alternating phrases' },
        { id: 'unison_octave', name: 'Unison/Octave Doubling', description: 'instruments play same melody' },
        { id: 'counter_melody', name: 'Counter-Melody', description: 'secondary independent melody' },
        { id: 'sequence', name: 'Melodic Sequence', description: 'motif repeated at different pitch' },
        { id: 'imitation', name: 'Imitative Counterpoint', description: 'instruments echo each other' },
        { id: 'question_answer', name: 'Question-Answer Phrase', description: 'rising then falling phrase pair' }
    ],

    /* ---------- 18. BASSLINES & BASS PATTERNS ---------- */
    bassPatterns: [
        { id: 'root_fifth', name: 'Root-Fifth Bass', description: 'simple root and fifth alternation' },
        { id: 'walking', name: 'Walking Bassline', description: 'quarter notes moving stepwise' },
        { id: 'syncopated', name: 'Syncopated Bass', description: 'off-beat emphasis' },
        { id: '808_slide', name: '808 Slide Bass', description: 'gliding 808 bass notes' },
        { id: 'sub_bass', name: 'Sub Bass Fundamental', description: 'deep sine wave foundation' },
        { id: 'reese', name: 'Reese Bass', description: 'detuned saw bass (dubstep)' },
        { id: 'acid', name: 'Acid Bassline', description: 'resonant filtered saw (techno)' },
        { id: 'piano_stride', name: 'Stride Piano Bass', description: 'alternating bass-chord jazz' },
        { id: 'pick_up', name: 'Pick-Up Bass Run', description: 'leading into chord change' },
        { id: 'pedal_point', name: 'Pedal Point Bass', description: 'sustained single bass note' },
        { id: 'call_response_bass', name: 'Call-Response Bass', description: 'bass answers melody phrases' },
        { id: 'octave_jump', name: 'Octave Jump Bass', description: 'alternating low and high bass' },
        { id: 'funk_groove', name: 'Funk Groove Bass', description: 'syncopated slap-style' },
        { id: 'doo_wop', name: 'Doo-Wop Walking', description: 'classic 50s bass movement' }
    ],

    /* ---------- 19. DRUM & PERCUSSION PATTERNS ---------- */
    drumPatterns: [
        { id: 'rock_basic', name: 'Basic Rock Beat', description: 'kick on 1,3 snare on 2,4' },
        { id: 'four_floor', name: 'Four-on-the-Floor', description: 'kick on every quarter note' },
        { id: 'breakbeat_amen', name: 'Amen Break', description: 'classic breakbeat sample pattern' },
        { id: 'boom_bap_pattern', name: 'Boom Bap Pattern', description: 'dusty hip-hop kick-snare' },
        { id: 'trap_roll', name: 'Trap Hi-Hat Roll', description: 'rapid 32nd note hi-hats' },
        { id: 'dnb_pattern', name: 'Drum & Bass Pattern', description: 'fast amen-style break' },
        { id: 'half_time', name: 'Half-Time Trap', description: 'snare on beat 3 only' },
        { id: 'dembow', name: 'Dembow Rhythm', description: 'reggaeton three-hit pattern' },
        { id: 'afrobeat_pattern', name: 'Afrobeat Pattern', description: 'interlocking polyrhythms' },
        { id: 'bhangra_dhol', name: 'Bhangra Dhol Pattern', description: 'dhol rhythmic excitation' },
        { id: 'garba_clap', name: 'Garba Clap Pattern', description: 'gujarati hand clap cycle' },
        { id: 'qawwali_clap', name: 'Qawwali Clap', description: 'sufi devotional clapping' },
        { id: 'mridangam_sollu', name: 'Mridangam Sollu', description: 'carnatic rhythmic syllables' },
        { id: 'chenda_pattern', name: 'Chenda Pattern', description: 'kerala temple drum pattern' },
        { id: 'tabla_theka', name: 'Tabla Theka', description: 'hindustani foundational rhythm' },
        { id: 'ghatam_pattern', name: 'Ghatam Pattern', description: 'clay pot percussion' },
        { id: 'kanjira_pattern', name: 'Kanjira Pattern', description: 'frame drum fills' },
        { id: 'brush_swing', name: 'Brush Swing', description: 'jazz brush cymbal swing' },
        { id: 'march_snare', name: 'March Snare Roll', description: 'military style snare' },
        { id: 'tribal_drums', name: 'Tribal Drum Circle', description: 'organic polyrhythmic drums' }
    ],

    /* ---------- 20. INSTRUMENT PLAYING TECHNIQUES ---------- */
    playingTechniques: [
        { id: 'legato', name: 'Legato', description: 'smooth connected notes' },
        { id: 'staccato', name: 'Staccato', description: 'short detached notes' },
        { id: 'marcato', name: 'Marcato', description: 'accented, marked notes' },
        { id: 'sfortzando', name: 'Sfortzando', description: 'sudden strong accent' },
        { id: 'pizzicato', name: 'Pizzicato', description: 'plucked strings' },
        { id: 'arco', name: 'Arco', description: 'bowed strings' },
        { id: 'tremolo', name: 'Tremolo', description: 'rapid repetition same note' },
        { id: 'vibrato_wide', name: 'Wide Vibrato', description: 'broad pitch oscillation' },
        { id: 'vibrato_narrow', name: 'Narrow Vibrato', description: 'subtle pitch oscillation' },
        { id: 'slide_guitar', name: 'Slide Guitar', description: 'bottleneck slide playing' },
        { id: 'hammer_on', name: 'Hammer-On', description: 'finger induction technique' },
        { id: 'pull_off', name: 'Pull-Off', description: 'finger removal technique' },
        { id: 'tapping', name: 'Two-Hand Tapping', description: 'virtuoso guitar technique' },
        { id: 'strum_fast', name: 'Fast Strumming', description: 'rapid strum patterns' },
        { id: 'fingerpick', name: 'Fingerpicking', description: 'individual string plucking' },
        { id: 'bowed_cymbals', name: 'Bowed Cymbals', description: 'ethereal bowed percussion' },
        { id: 'prepared_piano', name: 'Prepared Piano', description: 'objects on strings' },
        { id: 'circular_breathing', name: 'Circular Breathing', description: 'continuous wind sound' },
        { id: 'multiphonics', name: 'Multiphonics', description: 'multiple simultaneous pitches' },
        { id: 'overtone_singing', name: 'Overtone Singing', description: 'harmonic singing technique' }
    ],

    /* ---------- 21. VOCAL HARMONY & LAYERING ---------- */
    vocalTechniques: [
        { id: 'a_capella', name: 'A Cappella', description: 'voice only, no instruments' },
        { id: 'doo_wop', name: 'Doo-Wop Harmony', description: '50s style vocal harmony' },
        { id: 'barbershop', name: 'Barbershop Quartet', description: 'four-part close harmony' },
        { id: 'gospel', name: 'Gospel Choir', description: 'call-response gospel choir' },
        { id: 'operatic', name: 'Operatic Layering', description: 'classical trained voices' },
        { id: 'whisper_choir', name: 'Whisper Choir', description: 'breathy layered whispers' },
        { id: 'chant_monks', name: 'Monastic Chant', description: 'slow sacred chant voices' },
        { id: 'yodel', name: 'Yodeling', description: 'rapid register flipping' },
        { id: 'throat_singing', name: 'Throat Singing', description: 'tuvian-style overtone singing' },
        { id: 'vocal_percussion', name: 'Vocal Percussion', description: 'beatboxing elements' },
        { id: 'vocal_chops', name: 'Vocal Chops', description: 'rhythmic vocal samples' },
        { id: 'stacked_harmony', name: 'Stacked Harmony', description: 'multiple harmony layers' },
        { id: 'call_response_vocals', name: 'Call-Response Vocals', description: 'leader and group response' },
        { id: 'ad_libs', name: 'Ad-Lib Layers', description: 'improvised vocal fillers' },
        { id: 'hocketing', name: 'Hocketing', description: 'interlocking vocal fragments' },
        { id: 'formant_shift', name: 'Formant Shifting', description: 'vocal timbre transformation' },
        { id: 'granular_voice', name: 'Granular Voice', description: 'sliced vocal textures' },
        { id: 'reverse_vocals', name: 'Reverse Vocals', description: 'backwards vocal phrases' }
    ],

    /* ---------- 22. INTRODUCTIONS & ENDINGS ---------- */
    structures: [
        { id: 'slow_burn_intro', name: 'Slow Burn Intro', description: 'gradually building atmosphere' },
        { id: 'drum_intro', name: 'Drum-Only Intro', description: 'percussion establishes rhythm' },
        { id: 'vocal_hum_intro', name: 'Vocal Hum Intro', description: 'wordless vocal warmup' },
        { id: 'ambient_intro', name: 'Ambient Intro', description: 'atmospheric pads first' },
        { id: 'a_capella_intro', name: 'A Cappella Intro', description: 'voices establish key' },
        { id: 'sudden_drop', name: 'Sudden Drop', description: 'abrupt full arrangement entry' },
        { id: 'breakdown_build', name: 'Breakdown-Build', description: 'strip down then build up' },
        { id: 'call_intro', name: 'Instrumental Call', description: 'lead instrument introduces theme' },
        { id: 'fade_in', name: 'Fade-In Entry', description: 'gradual volume increase' },
        { id: 'hard_stop_ending', name: 'Hard Stop Ending', description: 'abrupt cut to silence' },
        { id: 'fade_out_ending', name: 'Fade-Out Ending', description: 'gradual volume decrease' },
        { id: 'outro_solo', name: 'Outro Solo', description: 'instrumental showcase ending' },
        { id: 'vocal_tag_ending', name: 'Vocal Tag Ending', description: 'memorable vocal hook repeat' },
        { id: 'ritardando_ending', name: 'Ritardando Ending', description: 'gradually slowing conclusion' },
        { id: 'coda_extend', name: 'Extended Coda', description: 'additional concluding section' },
        { id: 'circle_back', name: 'Circle Back', description: 'return to opening motif' },
        { id: 'dramatic_final_hit', name: 'Dramatic Final Hit', description: 'powerful last chord' }
    ],

    /* ---------- 23. EMOTIONAL JOURNEYS / INSTRUMENTAL ARCS ---------- */
    emotionalArcs: [
        { id: 'rising_action', name: 'Rising Action', description: 'tension builds gradually' },
        { id: 'falling_action', name: 'Falling Action', description: 'tension releases gradually' },
        { id: 'climax_peak', name: 'Climax Peak', description: 'maximum emotional intensity' },
        { id: 'calm_after', name: 'Calm After Storm', description: 'resolution and peace' },
        { id: 'journey_home', name: 'Journey Home', description: 'return to origin theme' },
        { id: 'dual_personality', name: 'Dual Personality', description: 'contrasting emotional sections' },
        { id: 'obsession', name: 'Obsession Build', description: 'increasing fixation intensity' },
        { id: 'release_catharsis', name: 'Cathartic Release', description: 'emotional purge and relief' },
        { id: 'hope_dawn', name: 'Hope at Dawn', description: 'optimism emerging' },
        { id: 'despair_deep', name: 'Deep Despair', description: 'maximum emotional low' },
        { id: 'transformation', name: 'Transformation Arc', description: 'music evolves significantly' },
        { id: 'cyclical_return', name: 'Cyclical Return', description: 'ends where it began' },
        { id: 'epic_quest', name: 'Epic Quest', description: 'heroic journey arc' },
        { id: 'intimate_moment', name: 'Intimate Moment', description: 'private emotional disclosure' },
        { id: 'collective_celebration', name: 'Collective Celebration', description: 'shared joy and unity' }
    ],

    /* ---------- 24. CINEMATIC SCENES & SITUATIONS ---------- */
    cinematicScenes: [
        { id: 'temple_dawn', name: 'Temple at Dawn', description: 'morning prayers, incense, bells' },
        { id: 'backwater_boat', name: 'Backwater Boat Journey', description: 'kerala canals, peaceful drift' },
        { id: 'monsoon_rain', name: 'Monsoon Rain Scene', description: 'heavy rain, earthy drums' },
        { id: 'wedding_procession', name: 'Wedding Procession', description: 'celebratory entrance music' },
        { id: 'festival_night', name: 'Festival Night', description: 'lights, crowds, joy' },
        { id: 'desert_ride', name: 'Desert Ride', description: 'vast open spaces, wind' },
        { id: 'mountain_climb', name: 'Mountain Climb', description: 'epic ascent, determination' },
        { id: 'ocean_waves', name: 'Ocean Waves', description: 'rhythmic surf, meditative' },
        { id: 'market_bustle', name: 'Market Bustle', description: 'busy street, vendor calls' },
        { id: 'rainy_cafe', name: 'Rainy Cafe', description: 'intimate, cozy atmosphere' },
        { id: 'space_journey', name: 'Space Journey', description: 'cosmic, otherworldly' },
        { id: 'ancient_battle', name: 'Ancient Battle', description: 'epic warfare, drums of war' },
        { id: 'romantic_dinner', name: 'Romantic Dinner', description: 'intimate, soft lighting' },
        { id: 'dance_floor', name: 'Dance Floor', description: 'club energy, dancing' },
        { id: 'funeral_procession', name: 'Funeral Procession', description: 'solemn, respectful' },
        { id: 'harvest_festival', name: 'Harvest Festival', description: 'agrarian celebration' },
        { id: 'train_journey', name: 'Train Journey', description: 'rhythmic motion, countryside' },
        { id: 'city_night', name: 'City at Night', description: 'urban lights, neon glow' },
        { id: 'forest_mystic', name: 'Mystic Forest', description: 'enchanted woods, mysteries' },
        { id: 'coronation', name: 'Coronation Scene', description: 'majestic, royal ceremony' }
    ],

    /* ---------- 25. SEASONS, WEATHER & TIME OF DAY ---------- */
    seasonsWeather: [
        { id: 'spring_bloom', name: 'Spring Bloom', description: 'new life, renewal, flowers' },
        { id: 'summer_heat', name: 'Summer Heat', description: 'intense warmth, drought' },
        { id: 'monsoon_rain', name: 'Monsoon Rain', description: 'heavy seasonal rain, earthy' },
        { id: 'autumn_leaves', name: 'Autumn Leaves', description: 'falling colors, melancholy' },
        { id: 'winter_snow', name: 'Winter Snow', description: 'cold, stillness, silence' },
        { id: 'dawn_breeze', name: 'Dawn Breeze', description: 'early morning freshness' },
        { id: 'noon_sun', name: 'High Noon Sun', description: 'maximum light, heat' },
        { id: 'sunset_glow', name: 'Sunset Glow', description: 'golden hour, warm colors' },
        { id: 'moonlit_night', name: 'Moonlit Night', description: 'silver light, dreams' },
        { id: 'storm_thunder', name: 'Storm & Thunder', description: 'dramatic weather, intensity' },
        { id: 'fog_misty', name: 'Misty Fog', description: 'obscured, mysterious' },
        { id: 'clear_skies', name: 'Clear Skies', description: 'open, unlimited, free' },
        { id: 'desert_wind', name: 'Desert Wind', description: 'dry, sweeping, vast' },
        { id: 'ocean_breeze', name: 'Ocean Breeze', description: 'salt air, coastal calm' },
        { id: 'mountain_cold', name: 'Mountain Cold', description: 'high altitude chill' }
    ],

    /* ---------- 26. FESTIVALS & CELEBRATIONS ---------- */
    festivals: [
        { id: 'onam', name: 'Onam (Kerala)', description: 'harvest festival, boat races, pookalam' },
        { id: 'vishu', name: 'Vishu (Kerala)', description: 'malayalam new year, kinezhana' },
        { id: 'thiruvathira', name: 'Thiruvathira', description: 'kerala women festival dance' },
        { id: 'pooram', name: 'Pooram Festival', description: 'kerala temple festival, elephants' },
        { id: 'theyyam_fest', name: 'Theyyam Festival', description: 'kerala ritual performance art' },
        { id: 'oppa_night', name: 'Oppana Night', description: 'malabar wedding celebration' },
        { id: 'ramzan', name: 'Ramzan / Eid', description: 'islamic festival of breaking fast' },
        { id: 'diwali', name: 'Diwali', description: 'festival of lights' },
        { id: 'holi', name: 'Holi', description: 'festival of colors' },
        { id: 'durga_puja', name: 'Durga Puja', description: 'bengali goddess celebration' },
        { id: 'pongal', name: 'Pongal', description: 'tamil harvest festival' },
        { id: 'ugadi', name: 'Ugadi', description: 'telugu+kannada new year' },
        { id: 'navaratri', name: 'Navaratri', description: 'nine nights of divine feminine' },
        { id: 'ganesh_chaturthi', name: 'Ganesh Chaturthi', description: 'lord ganesha birthday' },
        { id: 'christmas', name: 'Christmas', description: 'winter holiday celebration' },
        { id: 'new_year', name: 'New Year Eve', description: 'midnight countdown celebration' },
        { id: 'independence', name: 'Independence Day', description: 'national freedom celebration' },
        { id: 'kathakali', name: 'Kathakali Performance', description: 'kerala classical dance drama' }
    ],

    /* ---------- 27. PROSODY & PHRASING (Structural Meter Only) ---------- */
    prosody: [
        { id: 'iambic', name: 'Iambic Flow', description: 'da-DUM da-DUM rhythmic pulse' },
        { id: 'trochaic', name: 'Trochaic Flow', description: 'DUM-da DUM-da strong-weak' },
        { id: 'dactylic', name: 'Dactylic Flow', description: 'DUM-da-da DUM-da-da' },
        { id: 'anapestic', name: 'Anapestic Flow', description: 'da-da-DUM da-da-DUM' },
        { id: 'free_verse', name: 'Free Form Phrasing', description: 'no strict meter, organic' },
        { id: 'syllabic_count', name: 'Syllabic Count', description: 'fixed syllable per line structure' },
        { id: 'mora_count', name: 'Mora Count', description: 'weight-based rhythmic units' },
        { id: 'stress_pattern', name: 'Stress Pattern Emphasis', description: 'accented syllable placement' },
        { id: 'pause_dramatic', name: 'Dramatic Pause', description: 'strategic silence for effect' },
        { id: 'breath_phrasing', name: 'Breath-Based Phrasing', description: 'phrases follow natural breath' },
        { id: 'call_response_meter', name: 'Call-Response Meter', description: 'alternating rhythmic roles' },
        { id: 'overlapping_phrases', name: 'Overlapping Phrases', description: 'layered rhythmic entries' },
        { id: 'strophic_repeat', name: 'Strophic Repeat', description: 'same music, repeated structure' },
        { id: 'through_composed', name: 'Through-Composed', description: 'continuous evolving form' },
        { id: 'refrain_structure', name: 'Refrain Structure', description: 'recurring central section' }
    ],

    /* ---------- 28. COMPATIBILITY & CONFLICT RULES ---------- */
    compatibilityRules: [
        { id: 'raga_time_rule', type: 'warning', rule: 'Some ragas have traditional time restrictions (e.g., Bhairava = dawn, Yaman = evening). Breaking these creates "inauthentic" feel but can be intentionally fusion.' },
        { id: 'tala_tempo_rule', type: 'info', rule: 'Complex talas (7, 9, 11 beats) work best at moderate tempos (80-120 BPM). Very fast tempos obscure tala structure.' },
        { id: 'kerala_mappila_arabic', type: 'info', rule: 'Malabar/Mappila music traditionally uses Arabic musical influence. Combining with pure Western pop may clash culturally.' },
        { id: 'carnatic_hindustani_mix', type: 'info', rule: 'Carnatic (South) and Hindustani (North) classical traditions have distinct ornamental styles. Fusion works but requires careful voice leading.' },
        { id: 'drone_key_conflict', type: 'error', rule: 'Tanpura drone must match the raga Sa (tonic). Mismatched drone creates dissonance.' },
        { id: 'percussion_density', type: 'warning', rule: 'Too many percussion layers (5+) can muddy the mix. Limit to 3-4 complementary percussion instruments.' },
        { id: 'vocal_range_ragas', type: 'info', rule: 'Some ragas have wide ranges (3+ octaves) unsuitable for casual vocals. Stick to narrow-range ragas for vocal leads.' },
        { id: 'electronic_traditional', type: 'info', rule: 'Heavy electronic processing (distortion, bitcrush) on traditional acoustic instruments can destroy their character. Use subtly.' },
        { id: 'tempo_rage_mismatch', type: 'warning', rule: 'Very fast tempos (150+ BPM) with slow ragas (e.g., Bhairavi) create jarring contrast unless intentional fusion.' },
        { id: 'negative_key_clash', type: 'error', rule: 'Excluding a key while including a raga that requires it creates conflict. Check raga notes against key signature.' }
    ]
};

/* Export for use in app.js */
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MUSIC_DB;
}

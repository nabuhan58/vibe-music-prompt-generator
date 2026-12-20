/* =========================================================================
   RagaBol Studio — Songwriting Prompt Engine & UI Logic
   Requires: music-db.js and songwriting-db.js loaded first.
   Fully client-side. Produces ready-to-paste prompts for Suno / Udio / Lyria.
   ========================================================================= */

'use strict';

/* =========================================================================
   FIELD DEFINITIONS — every card on the grid
   ========================================================================= */

function swPick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function indianGenrePool() {
    return MUSIC_DB.genres.filter(g => g.family !== 'Global' && g.family !== 'Global Pop');
}

function allGenrePool() {
    return indianGenrePool().concat(SONG_DB.globalGenres);
}

const SONG_FIELDS = [
    { id: 'language', source: () => SONG_DB.songLanguages },
    { id: 'region', source: () => MUSIC_DB.regions },
    { id: 'raga', source: () => MUSIC_DB.ragas },
    { id: 'tala', source: () => MUSIC_DB.talas },
    { id: 'bpm', source: () => MUSIC_DB.tempos, transform: (t) => ({
        bpm: t.bpm[0] + Math.floor(Math.random() * (t.bpm[1] - t.bpm[0] + 1)),
        tempo: t.name
    }) },
    { id: 'key', source: () => MUSIC_DB.keys },
    { id: 'genre', source: () => allGenrePool() },
    { id: 'subgenre', source: () => SONG_DB.subgenres },
    { id: 'rhythm', source: () => SONG_DB.ruleOfThree.rhythm },
    { id: 'lead', source: () => SONG_DB.ruleOfThree.lead },
    { id: 'bed', source: () => SONG_DB.ruleOfThree.bed },
    { id: 'mood', source: () => MUSIC_DB.moods.concat(SONG_DB.rasas.map(r => r.name)) },
    { id: 'alankara', source: () => SONG_DB.alankaras },
    { id: 'kaafiya', source: () => SONG_DB.kaafiya },
    { id: 'radif', source: () => SONG_DB.radifs },
    { id: 'behar', source: () => SONG_DB.behars },
    { id: 'lexicon', source: () => SONG_DB.hindustaniLexicon },
    { id: 'storytelling', source: () => SONG_DB.storytelling },
    { id: 'structure', source: () => SONG_DB.structures },
    { id: 'gamaka', source: () => SONG_DB.gamakas }
];

/* =========================================================================
   STATE
   ========================================================================= */

const songState = {
    values: {},
    locked: {},
    trackTitle: ''
};

function initSongState() {
    SONG_FIELDS.forEach(f => {
        songState.locked[f.id] = false;
        rollField(f.id);
    });
    songState.trackTitle = '';
}

function rollField(id) {
    const f = SONG_FIELDS.find(x => x.id === id);
    const picked = swPick(f.source());
    songState.values[id] = f.transform ? f.transform(picked) : picked;
}

function rollUnlocked() {
    SONG_FIELDS.forEach(f => {
        if (!songState.locked[f.id]) rollField(f.id);
    });
}

function rollAll() {
    SONG_FIELDS.forEach(f => rollField(f.id));
}

function clearLocks() {
    SONG_FIELDS.forEach(f => { songState.locked[f.id] = false; });
}

function setFusionGenre() {
    const trad = swPick(indianGenrePool());
    const elec = swPick(SONG_DB.globalGenres);
    songState.values.genre = {
        id: 'fusion',
        name: trad.name + ' × ' + elec.name,
        family: 'Fusion',
        trad: trad.name,
        elec: elec.name
    };
}

/* -------------------------------------------------------------------------
   TRIGGER COMMANDS
   Randomize  — re-roll every unlocked field (locks respected)
   Surprise Me — full randomization of ALL fields, locks cleared
   Random Track — full randomization + a generated track title
   Fusion Track — re-roll unlocked fields and force a traditional × electronic fusion genre
   ------------------------------------------------------------------------- */

function doRandomize() {
    rollUnlocked();
    songState.trackTitle = '';
}

function doSurprise() {
    clearLocks();
    rollAll();
    songState.trackTitle = '';
}

function doRandomTrack() {
    clearLocks();
    rollAll();
    generateTrackTitle();
}

function doFusionTrack() {
    rollUnlocked();
    if (!songState.locked.genre) setFusionGenre();
}

function generateTrackTitle() {
    const id = songState.values.language.id;
    let pool = SONG_DB.titles.generic;
    if (['malayalam', 'manglish', 'mappila'].indexOf(id) !== -1) pool = SONG_DB.titles.malayalam;
    else if (['hindi', 'hindustani_mix', 'urdu'].indexOf(id) !== -1) pool = SONG_DB.titles.hindi_urdu;
    else if (id === 'tamil') pool = SONG_DB.titles.tamil;
    songState.trackTitle = swPick(pool);
}

/* =========================================================================
   PROMPT BUILDERS
   ========================================================================= */

function genrePhrase(v) {
    if (v.genre.family === 'Fusion') {
        return 'a fusion of ' + v.genre.trad + ' (traditional) with ' + v.genre.elec + ' (global electronic), ' + v.subgenre + ' sub-genre';
    }
    return v.genre.name + ' with ' + v.subgenre + ' sub-genre touches';
}

function buildShortPrompt() {
    const v = songState.values;
    return v.language.name + ' ' + genrePhrase(v) +
        ', raga ' + v.raga.name + ' over ' + v.tala.name +
        ' at ' + v.bpm.bpm + ' BPM in ' + v.key +
        ', ' + v.mood + ' mood. Rule of three — rhythm: ' + v.rhythm +
        ', lead: ' + v.lead + ', bed: ' + v.bed +
        '. Radif refrain: "' + v.radif.text + '".';
}

function buildEnhancedPrompt() {
    const v = songState.values;
    const parts = [
        'Songwriting prompt in ' + v.language.name + ' (' + v.language.note + ').',
        'Genre: ' + genrePhrase(v) + '.',
        'Region & culture: ' + v.region.name + ' — ' + v.region.character + '.',
        'Raga: ' + v.raga.name + ' (' + v.raga.type + ' tradition), arohana ' + v.raga.arohana +
            ', avarohana ' + v.raga.avarohana + ', characteristic phrases ' +
            v.raga.phrases.slice(0, 2).join(' and ') + ', gamaka: ' + v.gamaka + '.',
        'Tala: ' + v.tala.name + ' (' + v.tala.beats + ' beats, ' + v.tala.subdivision + '), ' +
            v.tala.feel + ', at ' + v.bpm.bpm + ' BPM (' + v.bpm.tempo + '), key of ' + v.key + '.',
        'Rule-of-three arrangement — Rhythm: ' + v.rhythm +
            '; Lead: ' + v.lead + ' carrying the ' + v.raga.name +
            ' phrases; Bed: ' + v.bed + '.',
        'Mood / rasa: ' + v.mood + '.',
        'Poetry: ' + v.alankara.name + ' — ' + v.alankara.guide +
            '. Kaafiya rhyme-end words: ' + v.kaafiya.words.join(', ') +
            '. Radif (repeating refrain at every line end): "' + v.radif.text +
            '" (' + v.radif.meaning + ').',
        'Meter (behar): ' + v.behar.name + ' — ' + v.behar.pattern + '; ' + v.behar.note + '.',
        'Hindustani lexicon mix: prefer ' + v.lexicon.desi + ' alongside ' + v.lexicon.urdu +
            ' (' + v.lexicon.meaning + ') — conversational Hindustani, not pure Sanskritized Hindi or pure Urdu.',
        'Storytelling: ' + v.storytelling.name + ' — ' + v.storytelling.guide + '.',
        'Structure: ' + v.structure + '.'
    ];
    if (songState.trackTitle) parts.push('Track title idea: "' + songState.trackTitle + '".');
    return parts.join('\n');
}

function buildWarnings() {
    const v = songState.values;
    const w = [];
    if (v.raga.timeTheor && v.raga.timeTheor !== 'any time' && v.bpm.bpm >= 140) {
        w.push('Raga ' + v.raga.name + ' is tied to ' + v.raga.timeTheor +
            ' in traditional time theory — at ' + v.bpm.bpm + ' BPM this is deliberate experimental fusion timing.');
    }
    if (v.tala.beats >= 12 && v.bpm.bpm > 140) {
        w.push('Complex ' + v.tala.beats + '-beat ' + v.tala.name + ' at ' + v.bpm.bpm +
            ' BPM may blur the rhythmic cycle — consider halving the tala or lowering the BPM.');
    }
    if ((v.raga.type === 'carnatic' || v.raga.type === 'hindustani') && v.genre.family === 'Global Electronic') {
        w.push(v.raga.name + ' (' + v.raga.type + ') over global electronic production — cross-tradition fusion; keep the raga phrases clear in the lead line.');
    }
    if (v.kaafiya.lang === 'hindi_urdu' && (v.language.id === 'malayalam' || v.language.id === 'tamil')) {
        w.push('Kaafiya pool is Hindi/Urdu while the song language is ' + v.language.name + ' — expect cross-lingual rhyme experiments.');
    }
    return w;
}

/* =========================================================================
   CARD VALUE FORMATTING
   ========================================================================= */

function fieldDisplay(id, v) {
    switch (id) {
        case 'language': return v.name;
        case 'region': return v.name;
        case 'raga': return v.name + ' (' + v.type + ')';
        case 'tala': return v.name + ' · ' + v.beats + ' beats (' + v.subdivision + ')';
        case 'bpm': return v.bpm + ' BPM · ' + v.tempo;
        case 'genre': return v.name;
        case 'alankara': return v.name;
        case 'kaafiya': return v.label + ': ' + v.words.slice(0, 3).join(', ') + ' …';
        case 'radif': return v.text + ' — ' + v.meaning;
        case 'behar': return v.name;
        case 'lexicon': return v.desi + ' / ' + v.urdu + ' (' + v.meaning + ')';
        case 'storytelling': return v.name;
        default: return String(v);
    }
}

/* =========================================================================
   i18n — multilingual UI (English / മലയാളം / हिन्दी)
   ========================================================================= */

const I18N = {
    en: {
        appTitle: 'RagaBol Studio',
        tagline: 'Indian & Malayalam AI Songwriting Prompt Generator · Suno / Udio / Lyria',
        uiLang: 'UI language',
        btnSurprise: '✨ Surprise Me',
        btnRandomize: '🎲 Randomize',
        btnRandomTrack: '🎵 Random Track',
        btnFusionTrack: '🔀 Fusion Track',
        btnLockAll: '🔒 Lock All',
        btnUnlockAll: '🔓 Unlock All',
        btnReset: '↺ Reset',
        outputTitle: '📋 Generated Songwriting Prompts',
        trackTitleLabel: 'Track title',
        shortPrompt: '✂️ Short prompt (Suno Style field)',
        enhancedPrompt: '📖 Enhanced prompt',
        copyShort: '📋 Copy Short',
        copyEnhanced: '📋 Copy Enhanced',
        layersTitle: '🏗️ Rule of Three — Rhythm / Lead / Bed',
        layerRhythm: '🥁 Rhythm',
        layerLead: '🎼 Lead',
        layerBed: '🎹 Bed',
        warningsTitle: '⚠️ Theory warnings',
        footerNote: 'Fully client-side · ready-to-paste prompts for AI music platforms',
        reroll: 'Re-roll this field',
        lock: 'Lock this field',
        unlock: 'Unlock this field',
        'field.language': 'Language', 'field.region': 'Region / Culture', 'field.raga': 'Raga',
        'field.tala': 'Tala', 'field.bpm': 'Tempo (BPM)', 'field.key': 'Key',
        'field.genre': 'Genre', 'field.subgenre': 'Sub-genre', 'field.rhythm': 'Rhythm instruments',
        'field.lead': 'Lead instrument', 'field.bed': 'Bed / drone', 'field.mood': 'Mood / Rasa',
        'field.alankara': 'Alankara (poetic device)', 'field.kaafiya': 'Kaafiya (rhyme ends)',
        'field.radif': 'Radif (refrain)', 'field.behar': 'Behar (meter)',
        'field.lexicon': 'Hindustani lexicon', 'field.storytelling': 'Storytelling',
        'field.structure': 'Structure', 'field.gamaka': 'Gamaka'
    },
    ml: {
        appTitle: 'രാഗബോൾ സ്റ്റുഡിയോ',
        tagline: 'ഇന്ത്യൻ & മലയാളം AI പാട്ടെഴുത്ത് പ്രോം്പ്റ്റ് ജനറേറ്റർ · Suno / Udio / Lyria',
        uiLang: 'UI ഭാഷ',
        btnSurprise: '✨ അത്ഭുതപ്പെടുത്തൂ',
        btnRandomize: '🎲 റാൻഡമൈസ്',
        btnRandomTrack: '🎵 റാൻഡം ട്രാക്ക്',
        btnFusionTrack: '🔀 ഫ്യൂഷൻ ട്രാക്ക്',
        btnLockAll: '🔒 എല്ലാം ലോക്ക്',
        btnUnlockAll: '🔓 എല്ലാം അൺലോക്ക്',
        btnReset: '↺ റീസെറ്റ്',
        outputTitle: '📋 തയ്യാറാക്കിയ പാട്ടെഴുത്ത് പ്രോം്പ്റ്റുകൾ',
        trackTitleLabel: 'ട്രാക്ക് തലക്കെട്ട്',
        shortPrompt: '✂️ ചുരുക്കം പ്രോം്പ്റ്റ് (Suno Style field)',
        enhancedPrompt: '📖 വിശദമായ പ്രോം്പ്റ്റ്',
        copyShort: '📋 ചുരുക്കം പകർത്തുക',
        copyEnhanced: '📋 വിശദം പകർത്തുക',
        layersTitle: '🏗️ മൂന്നിന്റെ നിയമം — Rhythm / Lead / Bed',
        layerRhythm: '🥁 താളം (Rhythm)',
        layerLead: '🎼 ലീഡ് (Lead)',
        layerBed: '🎹 ബെഡ് (Bed)',
        warningsTitle: '⚠️ സിദ്ധാന്ത മുന്നറിയിപ്പുകൾ',
        footerNote: 'പൂർണ്ണമായും ക്ലയന്റ്-സൈഡ് · AI സംഗീത പ്ലാറ്റ്‌ഫോമുകൾക്കുള്ള പ്രോം്പ്റ്റുകൾ',
        reroll: 'ഈ ഫീൾഡ് വീണ്ടും റോൾ ചെയ്യുക',
        lock: 'ഈ ഫീൾഡ് ലോക്ക് ചെയ്യുക',
        unlock: 'ഈ ഫീൾഡ് അൺലോക്ക് ചെയ്യുക',
        'field.language': 'ഭാഷ', 'field.region': 'പ്രദേശം / സംസ്‌കാരം', 'field.raga': 'രാഗം',
        'field.tala': 'താളം', 'field.bpm': 'ടെമ്പോ (BPM)', 'field.key': 'കീ (Key)',
        'field.genre': 'ജോണർ', 'field.subgenre': 'സബ്-ജോണർ', 'field.rhythm': 'താളവാദ്യങ്ങൾ',
        'field.lead': 'ലീഡ് വാദ്യം', 'field.bed': 'ബെഡ് / ഡ്രോൺ', 'field.mood': 'മൂഡ് / രസം',
        'field.alankara': 'അലങ്കാരം (കാവ്യാലങ്കാരം)', 'field.kaafiya': 'കാഫിയ (അന്ത്യപ്രാസം)',
        'field.radif': 'റദീഫ് (ആവർത്തനം)', 'field.behar': 'ബഹർ (മീറ്റർ)',
        'field.lexicon': 'ഹിന്ദുസ്ഥാനി പദമിശ്രം', 'field.storytelling': 'ആധുനിക ആഖ്യാനം',
        'field.structure': 'ഘടന', 'field.gamaka': 'ഗമകം'
    },
    hi: {
        appTitle: 'रागबोल स्टूडियो',
        tagline: 'भारतीय और मलयालम AI गीत-लेखन प्रॉम्प्ट जनरेटर · Suno / Udio / Lyria',
        uiLang: 'UI भाषा',
        btnSurprise: '✨ मुझे चौंकाओ',
        btnRandomize: '🎲 रैंडमाइज़',
        btnRandomTrack: '🎵 रैंडम ट्रैक',
        btnFusionTrack: '🔀 फ्यूज़न ट्रैक',
        btnLockAll: '🔒 सभी लॉक',
        btnUnlockAll: '🔓 सभी अनलॉक',
        btnReset: '↺ रीसेट',
        outputTitle: '📋 तैयार गीत-लेखन प्रॉम्प्ट',
        trackTitleLabel: 'ट्रैक शीर्षक',
        shortPrompt: '✂️ संक्षिप्त प्रॉम्प्ट (Suno Style field)',
        enhancedPrompt: '📖 विस्तृत प्रॉम्प्ट',
        copyShort: '📋 संक्षिप्त कॉपी',
        copyEnhanced: '📋 विस्तृत कॉपी',
        layersTitle: '🏗️ तीन का नियम — Rhythm / Lead / Bed',
        layerRhythm: '🥁 लय (Rhythm)',
        layerLead: '🎼 लीड (Lead)',
        layerBed: '🎹 बेड (Bed)',
        warningsTitle: '⚠️ सिद्धांत चेतावनियाँ',
        footerNote: 'पूरी तरह क्लाइंट-साइड · AI संगीत प्लेटफ़ॉर्म के लिए तैयार प्रॉम्प्ट',
        reroll: 'यह फ़ील्ड फिर से रोल करें',
        lock: 'यह फ़ील्ड लॉक करें',
        unlock: 'यह फ़ील्ड अनलॉक करें',
        'field.language': 'भाषा', 'field.region': 'क्षेत्र / संस्कृति', 'field.raga': 'राग',
        'field.tala': 'ताल', 'field.bpm': 'टेम्पो (BPM)', 'field.key': 'की (Key)',
        'field.genre': 'शैली', 'field.subgenre': 'उप-शैली', 'field.rhythm': 'लय वाद्य',
        'field.lead': 'लीड वाद्य', 'field.bed': 'बेड / ड्रोन', 'field.mood': 'मूड / रस',
        'field.alankara': 'अंकार (काव्यकला)', 'field.kaafiya': 'काफिया (रदीफ़)',
        'field.radif': 'रदीफ़ (आवर्तन)', 'field.behar': 'बहर (मीटर)',
        'field.lexicon': 'हिंदुस्तानी शब्द-मिश्रण', 'field.storytelling': 'आधुनिक कथा-शैली',
        'field.structure': 'संरचना', 'field.gamaka': 'गमका'
    }
};

let songUILang = 'en';

function t(key) {
    return (I18N[songUILang] && I18N[songUILang][key]) || I18N.en[key] || key;
}

/* =========================================================================
   UI RENDERING (browser only)
   ========================================================================= */

function buildCards() {
    const grid = document.getElementById('parameter-grid');
    grid.innerHTML = '';
    SONG_FIELDS.forEach(f => {
        const card = document.createElement('div');
        card.className = 'sw-card';
        card.id = 'card-' + f.id;

        const head = document.createElement('div');
        head.className = 'sw-card-head';

        const label = document.createElement('span');
        label.className = 'sw-card-label';
        label.dataset.i18n = 'field.' + f.id;
        label.textContent = t('field.' + f.id);

        const actions = document.createElement('span');
        actions.className = 'sw-card-actions';

        const dice = document.createElement('button');
        dice.className = 'sw-icon-btn';
        dice.textContent = '🎲';
        dice.title = t('reroll');
        dice.addEventListener('click', () => {
            rollField(f.id);
            refreshUI();
        });

        const lock = document.createElement('button');
        lock.className = 'sw-icon-btn sw-lock';
        lock.id = 'lock-' + f.id;
        lock.addEventListener('click', () => {
            songState.locked[f.id] = !songState.locked[f.id];
            refreshUI();
        });

        actions.appendChild(dice);
        actions.appendChild(lock);
        head.appendChild(label);
        head.appendChild(actions);

        const value = document.createElement('div');
        value.className = 'sw-value';
        value.id = 'value-' + f.id;

        card.appendChild(head);
        card.appendChild(value);
        grid.appendChild(card);
    });
}

function refreshCards() {
    SONG_FIELDS.forEach(f => {
        const valueEl = document.getElementById('value-' + f.id);
        if (valueEl) valueEl.textContent = fieldDisplay(f.id, songState.values[f.id]);
        const lockEl = document.getElementById('lock-' + f.id);
        if (lockEl) {
            const locked = songState.locked[f.id];
            lockEl.textContent = locked ? '🔒' : '🔓';
            lockEl.title = locked ? t('unlock') : t('lock');
            lockEl.classList.toggle('locked', locked);
            const card = document.getElementById('card-' + f.id);
            if (card) card.classList.toggle('locked', locked);
        }
        const dice = document.querySelector('#card-' + f.id + ' .sw-icon-btn');
        if (dice) dice.title = t('reroll');
    });
}

function renderOutput() {
    document.getElementById('short-prompt').textContent = buildShortPrompt();
    document.getElementById('enhanced-prompt').textContent = buildEnhancedPrompt();

    const titleRow = document.getElementById('track-title-row');
    if (songState.trackTitle) {
        titleRow.style.display = 'block';
        document.getElementById('track-title').textContent = songState.trackTitle;
    } else {
        titleRow.style.display = 'none';
    }

    document.getElementById('layer-rhythm').textContent =
        songState.values.tala.name + ' · ' + songState.values.rhythm + ' · ' + songState.values.bpm.bpm + ' BPM';
    document.getElementById('layer-lead').textContent =
        songState.values.lead + ' · raga ' + songState.values.raga.name +
        ' (' + songState.values.raga.arohana + ' / ' + songState.values.raga.avarohana + ')';
    document.getElementById('layer-bed').textContent =
        songState.values.bed + ' · key of ' + songState.values.key;

    const warnings = buildWarnings();
    const warnBox = document.getElementById('rule-warnings');
    warnBox.innerHTML = '';
    if (warnings.length) {
        const h = document.createElement('h3');
        h.textContent = t('warningsTitle');
        warnBox.appendChild(h);
        warnings.forEach(w => {
            const p = document.createElement('p');
            p.textContent = w;
            warnBox.appendChild(p);
        });
        warnBox.style.display = 'block';
    } else {
        warnBox.style.display = 'none';
    }
}

function refreshUI() {
    refreshCards();
    renderOutput();
}

function applyI18n() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll('.sw-lock').forEach(el => { el.title = t('lock'); });
    refreshUI();
}

function copyText(text, button) {
    const done = () => {
        const old = button.textContent;
        button.textContent = '✅';
        setTimeout(() => { button.textContent = old; }, 1200);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
        fallbackCopy(text, done);
    }
}

function fallbackCopy(text, done) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { /* noop */ }
    document.body.removeChild(ta);
}

function attachControlEvents() {
    document.getElementById('btn-surprise').addEventListener('click', () => { doSurprise(); refreshUI(); });
    document.getElementById('btn-randomize').addEventListener('click', () => { doRandomize(); refreshUI(); });
    document.getElementById('btn-random-track').addEventListener('click', () => { doRandomTrack(); refreshUI(); });
    document.getElementById('btn-fusion-track').addEventListener('click', () => { doFusionTrack(); refreshUI(); });

    document.getElementById('btn-lock-all').addEventListener('click', () => {
        SONG_FIELDS.forEach(f => { songState.locked[f.id] = true; });
        refreshUI();
    });
    document.getElementById('btn-unlock-all').addEventListener('click', () => {
        clearLocks();
        refreshUI();
    });
    document.getElementById('btn-reset').addEventListener('click', () => {
        initSongState();
        refreshUI();
    });

    document.getElementById('btn-copy-short').addEventListener('click', function () {
        copyText(buildShortPrompt(), this);
    });
    document.getElementById('btn-copy-enhanced').addEventListener('click', function () {
        copyText(buildEnhancedPrompt(), this);
    });

    document.getElementById('ui-lang').addEventListener('change', function () {
        songUILang = this.value;
        applyI18n();
    });
}

function initApp() {
    initSongState();
    buildCards();
    attachControlEvents();
    applyI18n();
}

if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', initApp);
}

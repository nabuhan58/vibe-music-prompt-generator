/* =========================================================================
   RagaFusion Studio — Core Engine & UI Logic
   Requires: music-db.js loaded first (defines MUSIC_DB)
   Guardrails: NO lyrics, NO audio playback, NO auth, fully client-side
   ========================================================================= */

'use strict';

/* =========================================================================
   MUSICOLOGY RULE ENGINE
   ========================================================================= */

const RuleEngine = {

    /* ---------- Utility: random pick ---------- */
    pick(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    },

    pickN(arr, n) {
        const shuffled = [...arr].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, n);
    },

    getValue(state, cardId, pool) {
        const card = state[cardId];
        if (card?.value) return card.value;
        const excluded = card?.excludedValue;
        const choices = !excluded ? pool : pool.filter(value => {
            const valueId = typeof value === 'string' ? value : value.id;
            const excludedId = typeof excluded === 'string' ? excluded : excluded.id;
            return value !== excluded && valueId !== excludedId;
        });
        return this.pick(choices.length > 0 ? choices : pool);
    },

    withoutExclusions(state) {
        const promptState = {};
        Object.keys(state).forEach(key => {
            const card = state[key];
            promptState[key] = card && typeof card === 'object' && !Array.isArray(card) ? { ...card } : card;
        });
        Object.keys(promptState).forEach(key => {
            const card = promptState[key];
            if (card?.triState === 'exclude') {
                promptState[key] = { ...card, value: null, excludedValue: card.value };
            }
        });
        return promptState;
    },

    getPool(cardId) {
        const pools = {
            language: MUSIC_DB.languages,
            region: MUSIC_DB.regions,
            genre: MUSIC_DB.genres,
            mood: MUSIC_DB.moods,
            key: MUSIC_DB.keys,
            raga: MUSIC_DB.ragas,
            tala: MUSIC_DB.talas,
            tempo: MUSIC_DB.tempos,
            beats: MUSIC_DB.globalGrooves,
            drums: MUSIC_DB.drumPatterns,
            melody: MUSIC_DB.melodyPatterns,
            bass: MUSIC_DB.bassPatterns,
            production: MUSIC_DB.production,
            era: MUSIC_DB.eras,
            fusionType: MUSIC_DB.fusionTypes,
            structure: MUSIC_DB.structures,
            arc: MUSIC_DB.emotionalArcs,
            scene: MUSIC_DB.cinematicScenes,
            season: MUSIC_DB.seasonsWeather,
            festival: MUSIC_DB.festivals,
            prosody: MUSIC_DB.prosody,
            leadInstrument: MUSIC_DB.indianInstruments.filter(i => i.family === 'string' || i.family === 'wind'),
            globalInstrument: MUSIC_DB.globalInstruments,
            vocal: MUSIC_DB.vocalTechniques,
            instruments: MUSIC_DB.indianInstruments,
            playingTech: MUSIC_DB.playingTechniques
        };
        return pools[cardId] || [];
    },

    resolveState(state) {
        const promptState = this.withoutExclusions(state);
        Object.keys(promptState).forEach(cardId => {
            const card = promptState[cardId];
            if (!card?.triState || card.value) return;
            const pool = this.getPool(cardId);
            if (pool.length > 0) {
                card.value = this.getValue(promptState, cardId, pool);
            }
        });
        return promptState;
    },

    /* ---------- Slot-based schema: Rule of Three ---------- */
    buildThreeLayers(state) {
        const rhythmDriver = this.buildRhythmDriver(state);
        const melodicLead = this.buildMelodicLead(state);
        const harmonicBed = this.buildHarmonicBed(state);
        return { rhythmDriver, melodicLead, harmonicBed };
    },

    buildRhythmDriver(state) {
        const tala = this.getValue(state, 'tala', MUSIC_DB.talas);
        const groove = this.getValue(state, 'beats', MUSIC_DB.globalGrooves);
        const drums = this.getValue(state, 'drums', MUSIC_DB.drumPatterns);
        const tempo = this.getValue(state, 'tempo', MUSIC_DB.tempos);
        const tempoStr = tempo.bpm ? `${tempo.bpm[0]}-${tempo.bpm[1]} BPM` : tempo.name;
        return `${tala.name} (${tala.beats} beats, ${tala.subdivision}) driven by ${drums.name.toLowerCase()} with ${groove.name.toLowerCase()} feel at ${tempoStr}`;
    },

    buildMelodicLead(state) {
        const raga = this.getValue(state, 'raga', MUSIC_DB.ragas);
        const stringWinds = MUSIC_DB.indianInstruments.filter(i => i.family === 'string' || i.family === 'wind');
        const instrument = this.getValue(state, 'leadInstrument', stringWinds);
        const motif = this.getValue(state, 'melody', MUSIC_DB.melodyPatterns);
        return `${instrument.name} playing raga ${raga.name} (${raga.arohana} / ${raga.avarohana}) with ${motif.name.toLowerCase()} articulation`;
    },

    buildHarmonicBed(state) {
        const key = this.getValue(state, 'key', MUSIC_DB.keys);
        const drone = this.pick(['tanpura drone', 'synth pad', 'string sustain', 'organ pad']);
        const bass = this.getValue(state, 'bass', MUSIC_DB.bassPatterns);
        return `${key} key with ${drone}, ${bass.name.toLowerCase()} foundation in low-mid frequencies`;
    },

    /* ---------- Compatibility checking ---------- */
    checkCompatibility(state) {
        const warnings = [];
        const errors = [];

        // Raga time theory vs tempo check
        if (state.raga?.value && state.tempo?.value) {
            const raga = state.raga.value;
            const tempo = state.tempo.value;
            const slowRagas = ['bhairavi', 'yaman', 'multani', 'puriya'];
            if (tempo.bpm && tempo.bpm[0] > 140 && slowRagas.includes(raga.id)) {
                warnings.push(`Raga ${raga.name} is traditionally slow/meditative — fast tempo (${tempo.bpm[0]}+ BPM) creates deliberate fusion contrast`);
            }
        }

        // Complex tala at fast tempo
        if (state.tala?.value && state.tempo?.value) {
            const tala = state.tala.value;
            const tempo = state.tempo.value;
            if (tala.beats >= 10 && tempo.bpm && tempo.bpm[0] > 140) {
                warnings.push(`Complex ${tala.beats}-beat tala (${tala.name}) at fast tempo may obscure rhythmic structure`);
            }
        }

        // Carnatic + Hindustani raga mix
        if (state.raga?.value) {
            const raga = state.raga.value;
            const genre = state.genre?.value;
            if (genre) {
                const isCarnaticRaga = raga.type === 'carnatic';
                const isCarnaticGenre = genre.family === 'Indian Classical' && genre.id === 'carnatic';
                const isHindustaniGenre = genre.family === 'Indian Classical' && genre.id === 'hindustani';
                if (isCarnaticRaga && isHindustaniGenre || !isCarnaticRaga && isCarnaticGenre) {
                    warnings.push(`Raga ${raga.name} (${raga.type}) mixed with ${genre.name} genre — cross-tradition fusion, ensure careful voice leading`);
                }
            }
        }

        return { warnings, errors };
    },

    /* ---------- Negative prompt builder ---------- */
    buildNegativePrompt(state, exclusions) {
        const negatives = new Set();

        // Always include base negatives (guardrail: no lyrics)
        ['lyrics', 'words', 'singing words', 'vocal melody with lyrics',
         'narrative', 'storytelling through voice', 'poetry', 'spoken word'].forEach(n => negatives.add(n));

        // Add user exclusions
        (exclusions || []).forEach(ex => negatives.add(ex));

        // Add category-based negatives from exclude state
        Object.values(state).forEach(card => {
            if (card && card.triState === 'exclude' && card.value) {
                const name = typeof card.value === 'string' ? card.value : card.value.name;
                if (name) negatives.add(name);
            }
        });

        return Array.from(negatives).join(', ');
    },

    /* ---------- Positive prompt builder (standard mode) ---------- */
    buildPositivePrompt(state, layers = this.buildThreeLayers(state)) {
        const parts = [];

        // Region & Origin
        if (state.region?.value) {
            parts.push(`Origin: ${state.region.value.name} (${state.region.value.character})`);
        }

        // Era & Style
        if (state.era?.value) {
            parts.push(`Era: ${state.era.value.name} — ${state.era.value.character || ''}`);
        }

        // Language / Dialect (timbral only, NO lyrics)
        if (state.language?.value && state.language.value.id !== 'instrumental') {
            parts.push(`Vocal timbre: ${state.language.value.phonetic}`);
        } else if (state.language?.value?.id === 'instrumental') {
            parts.push('Pure instrumental, no vocals');
        }

        // Genre
        if (state.genre?.value) {
            parts.push(`Genre: ${state.genre.value.name}`);
        }

        // Mood
        if (state.mood?.value) {
            const mood = typeof state.mood.value === 'string' ? state.mood.value : state.mood.value.name;
            parts.push(`Mood: ${mood}`);
        }

        if (state.fusionType?.value) {
            parts.push(`Fusion style: ${state.fusionType.value.name}`);
        }

        if (state.vocal?.value && state.language?.value?.id !== 'instrumental') {
            const vocal = state.vocal.value;
            parts.push(`Vocal style: ${vocal.name} — ${vocal.description}`);
        }

        if (state.instruments?.value) {
            const instrument = state.instruments.value;
            const family = instrument.family ? ` (${instrument.family})` : '';
            parts.push(`Instrumentation: ${instrument.name}${family}`);
        }

        if (state.globalInstrument?.value) {
            parts.push(`Global instrument: ${state.globalInstrument.value.name}`);
        }

        if (state.playingTech?.value) {
            const technique = state.playingTech.value;
            parts.push(`Playing technique: ${technique.name} — ${technique.description}`);
        }

        // Rule of Three layers
        parts.push(`RHYTHM DRIVER: ${layers.rhythmDriver}`);
        parts.push(`MELODIC LEAD: ${layers.melodicLead}`);
        parts.push(`HARMONIC BED: ${layers.harmonicBed}`);

        // Production
        if (state.production?.value) {
            const prod = state.production.value;
            const prodName = typeof prod === 'string' ? prod : prod.name;
            const prodDesc = typeof prod === 'string' ? '' : prod.description;
            parts.push(`Production: ${prodName}${prodDesc ? ' — ' + prodDesc : ''}`);
        }

        // Structure
        if (state.structure?.value) {
            parts.push(`Structure: ${state.structure.value.name} — ${state.structure.value.description}`);
        }

        // Cinematic/Seasonal
        if (state.scene?.value) {
            parts.push(`Scene: ${state.scene.value.name} — ${state.scene.value.description}`);
        }
        if (state.season?.value) {
            parts.push(`Atmosphere: ${state.season.value.name} — ${state.season.value.description}`);
        }

        // Festivals
        if (state.festival?.value) {
            parts.push(`Occasion: ${state.festival.value.name} — ${state.festival.value.description}`);
        }

        // Emotional arc
        if (state.arc?.value) {
            parts.push(`Emotional arc: ${state.arc.value.name} — ${state.arc.value.description}`);
        }

        // Prosody (structural meter only, NO text)
        if (state.prosody?.value) {
            parts.push(`Phrasing meter: ${state.prosody.value.name} — ${state.prosody.value.description}`);
        }

        return parts.join('. ') + '.';
    },

    /* ---------- Fusion mode prompt builder ---------- */
    buildFusionPrompt(state) {
        const stages = [];

        // 1. Fusion Archetype & Era
        const fusion = this.getValue(state, 'fusionType', MUSIC_DB.fusionTypes);
        const era = this.getValue(state, 'era', MUSIC_DB.eras);
        stages.push(`[${fusion.name} | ${era.name}]`);

        // 2. Anchor Groove / Shared Tala-Meter & BPM
        const tala = this.getValue(state, 'tala', MUSIC_DB.talas);
        const tempo = this.getValue(state, 'tempo', MUSIC_DB.tempos);
        const bpmRange = tempo.bpm ? `${tempo.bpm[0]}-${tempo.bpm[1]} BPM` : 'moderate BPM';
        stages.push(`[Anchor: ${tala.name} ${tala.subdivision} at ${bpmRange}]`);

        // 3. Regional Lead Instrument & Raga/Articulation
        const raga = this.getValue(state, 'raga', MUSIC_DB.ragas);
        const stringWinds = MUSIC_DB.indianInstruments.filter(i => i.family === 'string' || i.family === 'wind');
        const leadInst = this.getValue(state, 'leadInstrument', stringWinds);
        stages.push(`[Regional lead: ${leadInst.name} playing ${raga.name} — ${raga.character}]`);

        // 4. Global Electronic/Acoustic Counterpart
        const globalInst = this.getValue(state, 'globalInstrument', MUSIC_DB.globalInstruments);
        stages.push(`[Global counterpart: ${globalInst.name}]`);

        // 5. Vocal/Timbre & Dialect Phrasing Bridge
        const lang = this.getValue(state, 'language', MUSIC_DB.languages);
        stages.push(`[Timbre bridge: ${lang.phonetic}]`);

        // 6. Blending Mechanism
        const blend = this.pick(['Rhythmic Lock', 'Call-and-Response', 'Texture Layering', 'Structural Evolution']);
        stages.push(`[Blend: ${blend}]`);

        // 7. Spatial Mix, Atmospheric Context & Mastering
        const production = this.getValue(state, 'production', MUSIC_DB.production);
        const scene = this.getValue(state, 'scene', MUSIC_DB.cinematicScenes);
        const prodName = typeof production === 'string' ? production : production.name;
        stages.push(`[Mix: ${prodName}, Scene: ${scene.name}]`);

        return {
            prompt: stages.join(' + '),
            stages: stages
        };
    },

    /* ---------- Main generate function ---------- */
    generate(state, fusionMode) {
        const promptState = this.resolveState(state);
        const negative = this.buildNegativePrompt(state, state.exclusions);
        const layers = this.buildThreeLayers(promptState);
        const compatibility = this.checkCompatibility(promptState);
        if (fusionMode) {
            const fusion = this.buildFusionPrompt(promptState);
            return {
                positive: `${fusion.prompt}. ${this.buildPositivePrompt(promptState, layers)}`,
                negative: negative,
                fusionStages: fusion.stages,
                layers: layers,
                compatibility: compatibility
            };
        } else {
            return {
                positive: this.buildPositivePrompt(promptState, layers),
                negative: negative,
                fusionStages: null,
                layers: layers,
                compatibility: compatibility
            };
        }
    },

    /* ---------- Randomize value for a card ---------- */
    randomizeValue(cardId, currentState) {
        const card = currentState[cardId];
        if (!card || (card.locked && card.value)) return card?.value;

        const pool = this.getPool(cardId);
        if (!pool || pool.length === 0) return card?.value;

        let newValue;
        let attempts = 0;
        do {
            newValue = this.pick(pool);
            attempts++;
        } while (attempts < 10 && card.value &&
            ((newValue.id && card.value.id && newValue.id === card.value.id) || newValue === card.value));

        return newValue;
    }
};

/* =========================================================================
   UI STATE & CARD DEFINITIONS
   ========================================================================= */

const CARD_DEFINITIONS = [
    { id: 'language', title: '🌐 Language / Dialect', dbKey: 'languages', searchable: true },
    { id: 'region', title: '🗺️ Region / Origin', dbKey: 'regions', searchable: true },
    { id: 'genre', title: '🎭 Genre', dbKey: 'genres', searchable: true },
    { id: 'mood', title: '💫 Mood', dbKey: 'moods', searchable: true },
    { id: 'key', title: '🎹 Key', dbKey: 'keys', searchable: false },
    { id: 'raga', title: '🕉️ Key / Raga', dbKey: 'ragas', searchable: true },
    { id: 'tala', title: '🥁 Tala / Meter', dbKey: 'talas', searchable: true },
    { id: 'tempo', title: '⏱️ Tempo (BPM)', dbKey: 'tempos', searchable: false },
    { id: 'vocal', title: '🗣️ Vocal', dbKey: 'vocalTechniques', searchable: true },
    { id: 'instruments', title: '🎸 Instruments', dbKey: 'indianInstruments', searchable: true },
    { id: 'beats', title: '🎵 Beats / Grooves', dbKey: 'globalGrooves', searchable: true },
    { id: 'drums', title: '🥁 Drum Patterns', dbKey: 'drumPatterns', searchable: true },
    { id: 'melody', title: '🎼 Melody / Motif', dbKey: 'melodyPatterns', searchable: true },
    { id: 'bass', title: '🔊 Bassline', dbKey: 'bassPatterns', searchable: true },
    { id: 'production', title: '🎛️ Production', dbKey: 'production', searchable: true },
    { id: 'era', title: '📻 Era & Blending', dbKey: 'eras', searchable: true },
    { id: 'fusionType', title: '🔀 Fusion Type', dbKey: 'fusionTypes', searchable: true },
    { id: 'structure', title: '🏗️ Intro / Outro', dbKey: 'structures', searchable: true },
    { id: 'arc', title: '🌊 Emotional Arc', dbKey: 'emotionalArcs', searchable: true },
    { id: 'scene', title: '🎬 Cinematic Scene', dbKey: 'cinematicScenes', searchable: true },
    { id: 'season', title: '🌦️ Season / Weather', dbKey: 'seasonsWeather', searchable: true },
    { id: 'festival', title: '🎉 Festival / Occasion', dbKey: 'festivals', searchable: true },
    { id: 'prosody', title: '📏 Prosody / Meter', dbKey: 'prosody', searchable: true },
    { id: 'leadInstrument', title: '🎤 Lead Instrument', dbKey: 'indianInstruments', searchable: true },
    { id: 'globalInstrument', title: '🎹 Global Instrument', dbKey: 'globalInstruments', searchable: true },
    { id: 'playingTech', title: '👆 Playing Techniques', dbKey: 'playingTechniques', searchable: true }
];

/* =========================================================================
   APPLICATION STATE
   ========================================================================= */

let appState = {};
let cardElements = {};

function initState() {
    CARD_DEFINITIONS.forEach(def => {
        appState[def.id] = {
            locked: false,
            triState: 'auto',
            value: null
        };
    });
    appState.exclusions = [];
}

/* =========================================================================
   UI RENDERING
   ========================================================================= */

function getValuesForCard(def) {
    return MUSIC_DB[def.dbKey] || [];
}

function createCardElement(def) {
    const card = document.createElement('div');
    card.className = 'param-card';
    card.dataset.cardId = def.id;

    const values = getValuesForCard(def);

    const optionsHtml = values.map(v => {
        const name = typeof v === 'string' ? v : v.name;
        const id = typeof v === 'string' ? v : v.id;
        return `<option value="${id}">${name}</option>`;
    }).join('');

    card.innerHTML = `
        <div class="card-header">
            <span class="card-title">${def.title}</span>
            <button class="lock-toggle" title="Lock/Unlock">🔓</button>
        </div>
        <div class="card-body">
            <div class="tri-state">
                <button class="tri-state-btn" data-state="include">Include</button>
                <button class="tri-state-btn active" data-state="auto">Auto</button>
                <button class="tri-state-btn" data-state="exclude">Exclude</button>
            </div>
            <select class="param-select">
                <option value="">-- Auto (random) --</option>
                ${optionsHtml}
            </select>
            <div class="chip-container"></div>
            ${def.searchable ? '<input type="text" class="param-search" placeholder="Search...">' : ''}
            <div class="current-value"></div>
        </div>
    `;

    return card;
}

function setCardTriState(cardElement, cardState, triState) {
    cardState.triState = triState;
    cardElement.querySelectorAll('.tri-state-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.state === triState);
    });
}

function populateChips(cardElement, def) {
    const chipContainer = cardElement.querySelector('.chip-container');
    const values = getValuesForCard(def);
    const quickValues = values.slice(0, 6);

    quickValues.forEach(v => {
        const name = typeof v === 'string' ? v : v.name;
        const id = typeof v === 'string' ? v : v.id;
        const chip = document.createElement('span');
        chip.className = 'chip';
        chip.dataset.valueId = id;
        chip.textContent = name;
        chip.addEventListener('click', () => {
            cardElement.querySelectorAll('.chip').forEach(c => c.classList.remove('selected'));
            chip.classList.add('selected');
            const select = cardElement.querySelector('.param-select');
            select.value = id;
            setCardTriState(cardElement, appState[def.id], 'include');
            updateCardValue(def.id);
            generateAndDisplay();
        });
        chipContainer.appendChild(chip);
    });
}

function renderAllCards() {
    const grid = document.getElementById('parameter-grid');
    grid.innerHTML = '';
    cardElements = {};

    CARD_DEFINITIONS.forEach(def => {
        const card = createCardElement(def);
        populateChips(card, def);
        grid.appendChild(card);
        cardElements[def.id] = card;
        attachCardEvents(def, card);
    });
}

function attachCardEvents(def, card) {
    // Lock toggle
    const lockBtn = card.querySelector('.lock-toggle');
    lockBtn.addEventListener('click', () => {
        appState[def.id].locked = !appState[def.id].locked;
        lockBtn.textContent = appState[def.id].locked ? '🔒' : '🔓';
        card.classList.toggle('locked', appState[def.id].locked);
    });

    // Tri-state buttons
    card.querySelectorAll('.tri-state-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            setCardTriState(card, appState[def.id], btn.dataset.state);
            updateCardValue(def.id);
            generateAndDisplay();
        });
    });

    // Dropdown
    const select = card.querySelector('.param-select');
    select.addEventListener('change', () => {
        setCardTriState(card, appState[def.id], select.value ? 'include' : 'auto');
        updateCardValue(def.id);
        generateAndDisplay();
    });

    // Search
    const search = card.querySelector('.param-search');
    if (search) {
        search.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const options = select.querySelectorAll('option');
            options.forEach(opt => {
                if (opt.value === '') return;
                opt.style.display = opt.textContent.toLowerCase().includes(term) ? '' : 'none';
            });
        });
    }
}

function updateCardValue(cardId) {
    const def = CARD_DEFINITIONS.find(d => d.id === cardId);
    const card = cardElements[cardId];
    const state = appState[cardId];

    if (!def || !card) return;

    const select = card.querySelector('.param-select');
    const selectedId = select.value;
    const values = getValuesForCard(def);

    if (selectedId) {
        state.value = values.find(v => (v.id || v) === selectedId) || selectedId;
    } else {
        state.value = null;
    }

    // Update current value display
    const currentDiv = card.querySelector('.current-value');
    if (state.value) {
        const name = typeof state.value === 'string' ? state.value : state.value.name;
        currentDiv.textContent = `Current: ${name}`;
        currentDiv.classList.add('visible');
    } else {
        currentDiv.classList.remove('visible');
    }
}

/* =========================================================================
   GENERATION & DISPLAY
   ========================================================================= */

function collectState() {
    const state = {};
    CARD_DEFINITIONS.forEach(def => {
        const cardState = appState[def.id];
        state[def.id] = {
            value: cardState.value,
            triState: cardState.triState,
            locked: cardState.locked
        };
    });
    state.exclusions = appState.exclusions || [];
    return state;
}

function generateAndDisplay() {
    // Auto-fill random values for auto cards
    CARD_DEFINITIONS.forEach(def => {
        const cardState = appState[def.id];
        const shouldRandomize = cardState.triState === 'auto'
            ? !cardState.locked || !cardState.value
            : cardState.triState === 'include' && !cardState.value;
        if (shouldRandomize) {
            const newValue = RuleEngine.randomizeValue(def.id, appState);
            if (newValue) {
                cardState.value = newValue;
                const card = cardElements[def.id];
                if (card) {
                    const currentDiv = card.querySelector('.current-value');
                    const name = typeof newValue === 'string' ? newValue : newValue.name;
                    currentDiv.textContent = `Auto: ${name}`;
                    currentDiv.classList.add('visible');
                }
            }
        }
    });

    const state = collectState();
    const fusionMode = document.getElementById('fusion-mode').checked;
    const result = RuleEngine.generate(state, fusionMode);

    // Display prompts
    document.getElementById('positive-prompt').textContent = result.positive;
    document.getElementById('negative-prompt').textContent = result.negative;

    // Display layers
    document.getElementById('layer-rhythm').textContent = result.layers.rhythmDriver;
    document.getElementById('layer-melody').textContent = result.layers.melodicLead;
    document.getElementById('layer-harmony').textContent = result.layers.harmonicBed;

    // Display fusion pipeline
    const fusionSection = document.getElementById('fusion-section');
    if (fusionMode && result.fusionStages) {
        fusionSection.style.display = 'block';
        const pipeline = document.getElementById('fusion-pipeline');
        pipeline.innerHTML = result.fusionStages.map((stage, i) =>
            `<div class="fusion-stage">${stage}</div>${i < result.fusionStages.length - 1 ? '<span class="fusion-arrow">→</span>' : ''}`
        ).join('');
    } else {
        fusionSection.style.display = 'none';
    }

    // Display compatibility warnings
    const warningsDiv = document.getElementById('rule-warnings');
    const allIssues = [...result.compatibility.warnings, ...result.compatibility.errors];
    if (allIssues.length > 0) {
        warningsDiv.innerHTML = '<strong>⚠️ Compatibility Notes:</strong><ul>' +
            allIssues.map(w => `<li>${w}</li>`).join('') + '</ul>';
        warningsDiv.classList.add('active');
    } else {
        warningsDiv.classList.remove('active');
    }
}

/* =========================================================================
   CONTROL BAR EVENTS
   ========================================================================= */

function attachControlEvents() {
    document.getElementById('btn-surprise').addEventListener('click', () => {
        CARD_DEFINITIONS.forEach(def => {
            if (!appState[def.id].locked) {
                appState[def.id].triState = 'auto';
                appState[def.id].value = null;
                const card = cardElements[def.id];
                if (card) {
                    card.querySelectorAll('.tri-state-btn').forEach(b => b.classList.remove('active'));
                    card.querySelector('.tri-state-btn[data-state="auto"]').classList.add('active');
                    card.querySelector('.param-select').value = '';
                    card.querySelectorAll('.chip').forEach(c => c.classList.remove('selected'));
                    card.querySelector('.current-value').classList.remove('visible');
                }
            }
        });
        generateAndDisplay();
    });

    document.getElementById('btn-randomize').addEventListener('click', () => {
        generateAndDisplay();
    });

    document.getElementById('fusion-mode').addEventListener('change', () => {
        generateAndDisplay();
    });

    document.getElementById('btn-lock-all').addEventListener('click', () => {
        CARD_DEFINITIONS.forEach(def => {
            appState[def.id].locked = true;
            const card = cardElements[def.id];
            if (card) {
                card.classList.add('locked');
                card.querySelector('.lock-toggle').textContent = '🔒';
            }
        });
    });

    document.getElementById('btn-unlock-all').addEventListener('click', () => {
        CARD_DEFINITIONS.forEach(def => {
            appState[def.id].locked = false;
            const card = cardElements[def.id];
            if (card) {
                card.classList.remove('locked');
                card.querySelector('.lock-toggle').textContent = '🔓';
            }
        });
    });

    document.getElementById('btn-reset').addEventListener('click', () => {
        initState();
        renderAllCards();
        document.getElementById('fusion-mode').checked = false;
        generateAndDisplay();
    });

    document.getElementById('btn-copy-positive').addEventListener('click', () => {
        copyText(document.getElementById('positive-prompt').textContent);
    });
    document.getElementById('btn-copy-negative').addEventListener('click', () => {
        copyText(document.getElementById('negative-prompt').textContent);
    });
    document.getElementById('btn-copy-both').addEventListener('click', () => {
        const pos = document.getElementById('positive-prompt').textContent;
        const neg = document.getElementById('negative-prompt').textContent;
        copyText(`POSITIVE PROMPT:\n${pos}\n\nNEGATIVE PROMPT:\n${neg}`);
    });
}

function copyText(text) {
    navigator.clipboard.writeText(text).then(() => {
        console.log('Copied to clipboard');
    }).catch(err => {
        console.error('Copy failed:', err);
    });
}

/* =========================================================================
   INITIALIZATION
   ========================================================================= */

document.addEventListener('DOMContentLoaded', () => {
    initState();
    renderAllCards();
    attachControlEvents();
    generateAndDisplay();
});

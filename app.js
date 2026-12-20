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

    /* ---------- Slot-based schema: Rule of Three ---------- */
    buildThreeLayers(state) {
        const rhythmDriver = this.buildRhythmDriver(state);
        const melodicLead = this.buildMelodicLead(state);
        const harmonicBed = this.buildHarmonicBed(state);
        return { rhythmDriver, melodicLead, harmonicBed };
    },

    buildRhythmDriver(state) {
        const tala = state.tala?.value || this.pick(MUSIC_DB.talas);
        const groove = state.beats?.value || this.pick(MUSIC_DB.globalGrooves);
        const drums = state.drums?.value || this.pick(MUSIC_DB.drumPatterns);
        const tempo = state.tempo?.value || this.pick(MUSIC_DB.tempos);
        const tempoStr = tempo.bpm ? `${tempo.bpm[0]}-${tempo.bpm[1]} BPM` : tempo.name;
        return `${tala.name} (${tala.beats} beats, ${tala.subdivision}) driven by ${drums.name.toLowerCase()} with ${groove.name.toLowerCase()} feel at ${tempoStr}`;
    },

    buildMelodicLead(state) {
        const raga = state.raga?.value || this.pick(MUSIC_DB.ragas);
        const stringWinds = MUSIC_DB.indianInstruments.filter(i => i.family === 'string' || i.family === 'wind');
        const instrument = state.leadInstrument?.value || this.pick(stringWinds);
        const motif = state.melody?.value || this.pick(MUSIC_DB.melodyPatterns);
        return `${instrument.name} playing raga ${raga.name} (${raga.arohana} / ${raga.avarohana}) with ${motif.name.toLowerCase()} articulation`;
    },

    buildHarmonicBed(state) {
        const key = state.key?.value || this.pick(MUSIC_DB.keys);
        const drone = this.pick(['tanpura drone', 'synth pad', 'string sustain', 'organ pad']);
        const bass = state.bass?.value || this.pick(MUSIC_DB.bassPatterns);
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
    buildPositivePrompt(state) {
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

        // Rule of Three layers
        const layers = this.buildThreeLayers(state);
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
        const fusion = state.fusionType?.value || this.pick(MUSIC_DB.fusionTypes);
        const era = state.era?.value || this.pick(MUSIC_DB.eras);
        stages.push(`[${fusion.name} | ${era.name}]`);

        // 2. Anchor Groove / Shared Tala-Meter & BPM
        const tala = state.tala?.value || this.pick(MUSIC_DB.talas);
        const tempo = state.tempo?.value || this.pick(MUSIC_DB.tempos);
        const bpmRange = tempo.bpm ? `${tempo.bpm[0]}-${tempo.bpm[1]} BPM` : 'moderate BPM';
        stages.push(`[Anchor: ${tala.name} ${tala.subdivision} at ${bpmRange}]`);

        // 3. Regional Lead Instrument & Raga/Articulation
        const raga = state.raga?.value || this.pick(MUSIC_DB.ragas);
        const stringWinds = MUSIC_DB.indianInstruments.filter(i => i.family === 'string' || i.family === 'wind');
        const leadInst = state.leadInstrument?.value || this.pick(stringWinds);
        stages.push(`[Regional lead: ${leadInst.name} playing ${raga.name} — ${raga.character}]`);

        // 4. Global Electronic/Acoustic Counterpart
        const globalInst = state.globalInstrument?.value || this.pick(MUSIC_DB.globalInstruments);
        stages.push(`[Global counterpart: ${globalInst.name}]`);

        // 5. Vocal/Timbre & Dialect Phrasing Bridge
        const lang = state.language?.value || this.pick(MUSIC_DB.languages);
        stages.push(`[Timbre bridge: ${lang.phonetic}]`);

        // 6. Blending Mechanism
        const blend = this.pick(['Rhythmic Lock', 'Call-and-Response', 'Texture Layering', 'Structural Evolution']);
        stages.push(`[Blend: ${blend}]`);

        // 7. Spatial Mix, Atmospheric Context & Mastering
        const production = state.production?.value || this.pick(MUSIC_DB.production);
        const scene = state.scene?.value || this.pick(MUSIC_DB.cinematicScenes);
        const prodName = typeof production === 'string' ? production : production.name;
        stages.push(`[Mix: ${prodName}, Scene: ${scene.name}]`);

        return {
            prompt: stages.join(' + '),
            stages: stages
        };
    },

    /* ---------- Main generate function ---------- */
    generate(state, fusionMode) {
        if (fusionMode) {
            const fusion = this.buildFusionPrompt(state);
            const negative = this.buildNegativePrompt(state, state.exclusions);
            return {
                positive: fusion.prompt,
                negative: negative,
                fusionStages: fusion.stages,
                layers: this.buildThreeLayers(state),
                compatibility: this.checkCompatibility(state)
            };
        } else {
            const positive = this.buildPositivePrompt(state);
            const negative = this.buildNegativePrompt(state, state.exclusions);
            return {
                positive: positive,
                negative: negative,
                fusionStages: null,
                layers: this.buildThreeLayers(state),
                compatibility: this.checkCompatibility(state)
            };
        }
    },

    /* ---------- Randomize value for a card ---------- */
    randomizeValue(cardId, currentState) {
        const card = currentState[cardId];
        if (!card || card.locked) return card?.value;

        const dbMap = {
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
            leadInstrument: MUSIC_DB.indianInstruments,
            globalInstrument: MUSIC_DB.globalInstruments,
            vocal: MUSIC_DB.vocalTechniques,
            instruments: MUSIC_DB.indianInstruments,
            playingTech: MUSIC_DB.playingTechniques
        };

        const pool = dbMap[cardId];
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
            setTriState(def.id, 'include');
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
            card.querySelectorAll('.tri-state-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            appState[def.id].triState = btn.dataset.state;
            updateCardValue(def.id);
            generateAndDisplay();
        });
    });

    // Dropdown
    const select = card.querySelector('.param-select');
    select.addEventListener('change', () => {
        if (select.value) {
            setTriState(def.id, 'include');
        }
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

function setTriState(cardId, triState) {
    const card = cardElements[cardId];
    if (!card) return;
    appState[cardId].triState = triState;
    card.querySelectorAll('.tri-state-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.state === triState);
    });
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

    // Sync chip selection with current value
    const currentId = state.value ? (state.value.id || state.value) : null;
    card.querySelectorAll('.chip').forEach(chip => {
        chip.classList.toggle('selected', chip.dataset.valueId === currentId);
    });

    // Update current value display
    const currentDiv = card.querySelector('.current-value');
    if (state.value) {
        const name = typeof state.value === 'string' ? state.value : state.value.name;
        const prefix = state.triState === 'auto' ? 'Auto' : 'Current';
        currentDiv.textContent = `${prefix}: ${name}`;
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
        if (cardState.triState === 'auto' && !cardState.locked) {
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
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showToast('Copied to clipboard');
        }).catch(err => {
            fallbackCopy(text);
        });
    } else {
        fallbackCopy(text);
    }
}

function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
        document.execCommand('copy');
        showToast('Copied to clipboard');
    } catch (err) {
        showToast('Copy failed — select and copy manually');
    }
    document.body.removeChild(textarea);
}

function showToast(message) {
    let toast = document.getElementById('toast-notification');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast-notification';
        toast.style.cssText = 'position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#1a1a2e;color:#eaeaea;padding:12px 24px;border-radius:8px;border:1px solid #e94560;z-index:10000;font-size:14px;box-shadow:0 4px 20px rgba(0,0,0,0.4);';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.style.display = 'block';
    setTimeout(() => { toast.style.display = 'none'; }, 2000);
}

/* =========================================================================
   PRESETS & URL SHARING
   ========================================================================= */

function serializeState() {
    const serialized = {};
    CARD_DEFINITIONS.forEach(def => {
        const s = appState[def.id];
        serialized[def.id] = {
            locked: s.locked,
            triState: s.triState,
            valueId: s.value ? (s.value.id || s.value) : null
        };
    });
    serialized.fusionMode = document.getElementById('fusion-mode').checked;
    return serialized;
}

function deserializeState(serialized) {
    initState();
    if (!serialized) return;

    CARD_DEFINITIONS.forEach(def => {
        const s = serialized[def.id];
        if (!s) return;
        appState[def.id].locked = s.locked || false;
        appState[def.id].triState = s.triState || 'auto';
        if (s.valueId) {
            const values = getValuesForCard(def);
            appState[def.id].value = values.find(v => (v.id || v) === s.valueId) || s.valueId;
        }
    });

    document.getElementById('fusion-mode').checked = serialized.fusionMode || false;

    // Update UI to match
    renderAllCards();
    CARD_DEFINITIONS.forEach(def => {
        const card = cardElements[def.id];
        const s = appState[def.id];
        if (!card) return;
        card.querySelector('.lock-toggle').textContent = s.locked ? '🔒' : '🔓';
        card.classList.toggle('locked', s.locked);
        card.querySelectorAll('.tri-state-btn').forEach(b => {
            b.classList.toggle('active', b.dataset.state === s.triState);
        });
        if (s.value) {
            const id = s.value.id || s.value;
            card.querySelector('.param-select').value = id;
        }
        updateCardValue(def.id);
    });
}

function encodeStateToURL() {
    const serialized = serializeState();
    const json = JSON.stringify(serialized);
    const encoded = btoa(encodeURIComponent(json));
    return encoded;
}

function decodeStateFromURL(hash) {
    try {
        const json = decodeURIComponent(atob(hash));
        return JSON.parse(json);
    } catch (e) {
        return null;
    }
}

/* ----- Presets (localStorage) ----- */

function getPresets() {
    try {
        return JSON.parse(localStorage.getItem('rafusion_presets') || '[]');
    } catch (e) {
        return [];
    }
}

function savePresets(presets) {
    localStorage.setItem('rafusion_presets', JSON.stringify(presets));
}

function saveCurrentPreset(name) {
    const presets = getPresets();
    const preset = {
        id: Date.now().toString(),
        name: name || `Preset ${presets.length + 1}`,
        date: new Date().toISOString(),
        state: serializeState()
    };
    presets.push(preset);
    savePresets(presets);
    renderPresetsList();
    showToast(`Preset "${preset.name}" saved`);
}

function loadPreset(id) {
    const presets = getPresets();
    const preset = presets.find(p => p.id === id);
    if (!preset) return;
    deserializeState(preset.state);
    generateAndDisplay();
    showToast(`Loaded "${preset.name}"`);
}

function deletePreset(id) {
    const presets = getPresets();
    const idx = presets.findIndex(p => p.id === id);
    if (idx === -1) return;
    const name = presets[idx].name;
    presets.splice(idx, 1);
    savePresets(presets);
    renderPresetsList();
    showToast(`Deleted "${name}"`);
}

function renderPresetsList() {
    const list = document.getElementById('presets-list');
    const presets = getPresets();

    if (presets.length === 0) {
        list.innerHTML = '<p style="color:var(--text-muted);grid-column:1/-1;text-align:center;padding:1rem;">No saved presets yet. Save your current settings!</p>';
        return;
    }

    list.innerHTML = presets.map(p => `
        <div class="preset-item">
            <div class="preset-info">
                <div class="preset-name">${escapeHtml(p.name)}</div>
                <div class="preset-date">${new Date(p.date).toLocaleDateString()}</div>
            </div>
            <div class="preset-actions">
                <button class="preset-btn load" data-id="${p.id}">Load</button>
                <button class="preset-btn delete" data-id="${p.id}">✕</button>
            </div>
        </div>
    `).join('');

    list.querySelectorAll('.preset-btn.load').forEach(btn => {
        btn.addEventListener('click', () => loadPreset(btn.dataset.id));
    });
    list.querySelectorAll('.preset-btn.delete').forEach(btn => {
        btn.addEventListener('click', () => deletePreset(btn.dataset.id));
    });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function exportPresets() {
    const presets = getPresets();
    const data = JSON.stringify(presets, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'rafusion-presets.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Presets exported');
}

function importPresets(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const imported = JSON.parse(e.target.result);
            if (!Array.isArray(imported)) throw new Error('Invalid format');
            const existing = getPresets();
            const merged = [...existing, ...imported];
            savePresets(merged);
            renderPresetsList();
            showToast(`Imported ${imported.length} preset(s)`);
        } catch (err) {
            showToast('Import failed: invalid JSON');
        }
    };
    reader.readAsText(file);
}

/* =========================================================================
   INITIALIZATION
   ========================================================================= */

document.addEventListener('DOMContentLoaded', () => {
    initState();
    renderAllCards();
    attachControlEvents();

    // Load state from URL hash if present
    if (window.location.hash.length > 1) {
        const serialized = decodeStateFromURL(window.location.hash.substring(1));
        if (serialized) {
            deserializeState(serialized);
        }
    }

    generateAndDisplay();

    // Presets panel events
    document.getElementById('btn-presets').addEventListener('click', () => {
        const section = document.getElementById('presets-section');
        section.style.display = section.style.display === 'none' ? 'block' : 'none';
        if (section.style.display === 'block') {
            renderPresetsList();
        }
    });
    document.getElementById('btn-close-presets').addEventListener('click', () => {
        document.getElementById('presets-section').style.display = 'none';
    });
    document.getElementById('btn-save-preset').addEventListener('click', () => {
        const nameInput = document.getElementById('preset-name');
        saveCurrentPreset(nameInput.value.trim());
        nameInput.value = '';
    });
    document.getElementById('btn-export-presets').addEventListener('click', exportPresets);
    document.getElementById('btn-import-presets').addEventListener('click', () => {
        document.getElementById('import-file').click();
    });
    document.getElementById('import-file').addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            importPresets(e.target.files[0]);
            e.target.value = '';
        }
    });

    // Share button
    document.getElementById('btn-share').addEventListener('click', () => {
        const encoded = encodeStateToURL();
        const url = window.location.origin + window.location.pathname + '#' + encoded;
        copyText(url);
        showToast('Shareable URL copied!');
    });
});

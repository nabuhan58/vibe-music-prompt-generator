# RagaFusion Studio

**Multilingual AI Music Prompt Generator** for AI music engines (Suno, Udio, Lyria).

A fully client-side web application that generates rule-validated, music-production-only prompts. No lyrics. No audio playback. No authentication. Zero backend dependencies.

## Features

- **28-dimension musicology database** covering Global, Pan-Indian, and Kerala/Malabar traditions
- **Rule-of-Three sonic layers**: Rhythm Driver + Melodic Lead + Harmonic Bed
- **Fusion Mode** with structured 7-stage pipeline for genre-blending prompts
- **Tri-state cards**: Include / Auto / Exclude with lock toggles
- **Compatibility rule engine** with warnings for traditional music theory conflicts
- **Positive + Negative prompt generation** ready to copy into Suno, Udio, or Lyria

## Guardrails

| Rule | Status |
|------|--------|
| No lyrics or songwriting | Enforced — musical style, instrumentation, vocal timbre & production only |
| No audio playback | No Web Audio API, MIDI players, or `<audio>` tags |
| No auth/paywalls | Instant access, zero login or API keys |
| Fully client-side | Zero backend dependencies |

## Files

| File | Purpose |
|------|---------|
| `index.html` | Application shell and UI layout |
| `styles.css` | Dark theme with responsive card grid |
| `music-db.js` | MUSIC_DB taxonomy (28 dimensions, fully populated) |
| `app.js` | Rule engine and UI logic |

## Usage

1. Open `index.html` in any modern browser
2. Use **Surprise Me** for a fully random prompt, or **Randomize** to regenerate respecting locked cards
3. Toggle **Fusion Mode** for structured genre-blending prompts
4. Lock cards (🔒) to preserve values across randomizations
5. Set cards to **Include** to force values, or **Exclude** to push to negative prompt
6. Copy positive/negative prompts for use in AI music engines

## Musicology Coverage

The database spans:

- ** Languages & Dialects** — Malayalam, Tamil, Hindi, Sanskrit chant, Arabic, and more
- **Regions** — Kerala, Malabar, Tamil Nadu, Punjab, Rajasthan, and global origins
- **Genres** — Carnatic, Hindustani, Filmi, Mappila, Theyyam, Bhangra, Qawwali, and global genres
- **Ragas** — 15 ragas with Arohana/Avarohana, characteristic phrases, and time theory
- **Talas** — Carnatic, Hindustani, and Kerala temple rhythmic cycles
- **Instruments** — Veena, Mridangam, Chenda, Sitar, Tabla, and global acoustic/electronic
- **Production** — Sidechain, reverb types, distortion, modulation, and more
- **And 17 more dimensions** — moods, keys, scales, grooves, basslines, drum patterns, playing techniques, vocal harmonies, structures, emotional arcs, cinematic scenes, seasons, festivals, prosody, and compatibility rules

## Browser Support

Works in all modern browsers (Chrome, Firefox, Safari, Edge). No build step required.

---

## RagaBol Studio — AI Songwriting Prompt Generator

Open **`songwriting.html`** for a second, complementary app: randomized **songwriting** prompts for Indian & Malayalam music, ready to paste into Suno / Udio / Lyria.

- **20 locked fields** — language (incl. Manglish & Hindustani Mix), region, raga (arohana/avarohana + gamaka), tala, BPM, key, genre, sub-genre, rule-of-three instruments (Rhythm / Lead / Bed), mood/rasa, alankara, kaafiya, radif, behar meter, Hindustani lexicon, storytelling, structure, gamaka
- **Trigger commands** — Surprise Me (full randomization), Randomize (respects locks), Random Track (adds a title), Fusion Track (traditional × electronic blend)
- **Short + Enhanced prompts** with copy buttons for Suno's Style field
- **Poetry layer** — kaafiya rhyme-end words, radif refrains, alankara devices, Behr meters, Dil/Qalb-style Hindustani lexicon pairs
- **Trilingual UI** — English / മലയാളം / हिन्दी
- **Rule engine warnings** for raga time theory vs BPM and complex tala at high tempo

| File | Purpose |
|------|---------|
| `songwriting.html` | Songwriting app shell |
| `songwriting.css` | Dark theme for the songwriting app |
| `songwriting-db.js` | SONG_DB taxonomy (languages, rasas, alankaras, kaafiya/radif, behars, lexicon, electronic genres, pools) |
| `songwriting-app.js` | Songwriting engine, locks, commands, prompt builders, i18n |

Both apps are fully client-side and share `music-db.js`.

## Standalone single-file builds

- `ragafusion-standalone.html` — entire RagaFusion Studio with CSS and JS inlined
- `ragabol-standalone.html` — entire RagaBol Studio with CSS and JS inlined

Download either file and open it directly in any browser — no sibling files, server, or build step needed.

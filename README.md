# RagaFusion Studio

**Multilingual AI Music Prompt Generator** for AI music engines (Suno, Udio, Lyria).

A fully client-side, single-file web application that generates rule-validated, music-production-only prompts. No lyrics. No audio playback. No authentication. Zero backend dependencies.

## Features

- **28-dimension musicology database** covering Global, Pan-Indian, and Kerala/Malabar traditions
  - 22 ragas with Arohana/Avarohana and characteristic phrases
  - 26 languages/dialects with phonetic timbral descriptions
  - 38 Indian instruments + 25 global instruments
  - 35 genres across Indian classical, folk, and global styles
- **Rule-of-Three sonic layers**: Rhythm Driver + Melodic Lead + Harmonic Bed
- **Fusion Mode** with structured 7-stage pipeline for genre-blending prompts
- **Tri-state cards**: Include / Auto / Exclude with lock toggles
- **Compatibility rule engine** with warnings for traditional music theory conflicts
- **Positive + Negative prompt generation** ready to copy into Suno, Udio, or Lyria
- **Descriptor-only output**: comma-separated descriptors without section labels in standard and Fusion modes
- **Length-limited STYLE PROMPT boxes**: under 120 and under 250 characters with individual copy buttons
- **Presets**: Save, load, export, and import prompt configurations
- **URL sharing**: Encode settings in a shareable link
- **Copy buttons** with fallback for `file://` protocol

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
| `index.html` | Complete self-contained app with inline CSS, music database, and rule engine |

Download only `index.html` for personal use; no other project files are required.

## Usage

1. Download `index.html` and open it in any modern browser
2. Use **Surprise Me** for a fully random prompt, or **Randomize** to regenerate respecting locked cards
3. Toggle **Fusion Mode** for structured genre-blending prompts
4. Lock cards (🔒) to preserve values across randomizations
5. Set cards to **Include** to force values, or **Exclude** to push to negative prompt
6. Copy the positive, negative, or length-limited STYLE PROMPT outputs for use in AI music engines

## Musicology Coverage

The database spans:

- ** Languages & Dialects** — Malayalam, Tamil, Hindi, Sanskrit chant, Arabic, and more
- **Regions** — Kerala, Malabar, Tamil Nadu, Punjab, Rajasthan, and global origins
- **Genres** — Carnatic, Hindustani, Filmi, Mappila, Theyyam, Bhangra, Qawwali, and global genres
- **Ragas** — 22 ragas with Arohana/Avarohana, characteristic phrases, and time theory
- **Talas** — Carnatic, Hindustani, and Kerala temple rhythmic cycles
- **Instruments** — Veena, Mridangam, Chenda, Sitar, Tabla, and global acoustic/electronic
- **Production** — Sidechain, reverb types, distortion, modulation, and more
- **And 17 more dimensions** — moods, keys, scales, grooves, basslines, drum patterns, playing techniques, vocal harmonies, structures, emotional arcs, cinematic scenes, seasons, festivals, prosody, and compatibility rules

## Browser Support

Works in all modern browsers (Chrome, Firefox, Safari, Edge). No build step required.

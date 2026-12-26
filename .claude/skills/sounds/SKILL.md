---
name: sounds
description: Adding or converting sound files (assets/sounds) - wav to mp3 conversion with ffmpeg, encoding settings, import.json registration and build:sounds. Use when the user gives a new sound file or asks to convert, trim or register a sound.
---

Sounds live in `assets/sounds/{animals,background,effects,ui}/`. The registry is `assets/sounds/import.json` (`group.key` → `{ path, level }`, `level` is the 0–1 volume); `src/game/soundSources.ts` is generated from it by `npm run build:sounds` (never edit by hand; `npm run check:sounds` is part of `npm run check`) and registered with the engine audio in `src/sounds.ts` (imported by `index.ts`). Play sounds through the hooks in `src/hooks/` (`useSoundPlayer`). Playback uses `react-native-audio-api`: one shared `AudioContext` (`react-game-engine/src/audio/audioContext.ts`) decodes each file once into an `AudioBuffer`, and `SoundPlayer` (`react-game-engine/src/audio/soundPlayer.ts`) plays it through a buffer source and a gain node. `require`d files decode only as mp3 / wav / m4a / aac.

## Format

Every sound is **mp3, mono, 44100 Hz, CBR**. Existing effects use 56–96 kbps (short impacts / loops 56–96, music higher). Do not leave `.wav` in `assets/sounds/`. File names are lowercase `snake_case`. On mobile every group except `background` is decoded at 22050 Hz (`EFFECT_SAMPLE_RATE` in `react-game-engine/src/audio/audioContext.ts`) to save memory, so effect detail above 11 kHz is lost; music decodes at the context rate.

## Converting a new file

The machine has no ffmpeg / python / lame installed. Use the `ffmpeg-static` npm package from the scratchpad (never install it into the project):

```bash
S=<scratchpad dir>; mkdir -p "$S/ff" && cd "$S/ff" && npm init -y && npm i ffmpeg-static   # once per session
FF="$S/ff/node_modules/ffmpeg-static/ffmpeg.exe"
"$FF" -hide_banner -y -i assets/sounds/effects/x.wav -ac 1 -ar 44100 -c:a libmp3lame -b:a 96k assets/sounds/effects/x.mp3
rm assets/sounds/effects/x.wav
```

- Check loudness first with `-af volumedetect -f null -` (look at `mean_volume` / `max_volume`); pick `level` in `import.json` by ear-neutral comparison with neighbours (loops / ambience 0.05–0.3, impacts 0.3–0.6, UI / jingles 0.8–1).
- Trim with `-ss <start> -t <seconds>` (before `-i` for the start); fade the tail of one-shots with `-af afade=t=out:st=<end-0.05>:d=0.05`.
- For loops keep the cut at zero crossings; mp3 encoder padding adds a tiny gap, so prefer a long loop over a very short one.
- Keep files small (effects usually 8–30 KB); lower the bitrate before keeping a big file.

## Registering

1. Add `"<key>": { "path": "<group>/<file>.mp3", "level": <0–1> }` to the right group in `assets/sounds/import.json` (camelCase key).
2. `npm run build:sounds`.
3. Use the id (`'<group>.<key>'`) with the sound hooks.
4. Only do steps 1–3 when the user asks to wire the sound up; "convert this sound" means just step "Converting".

## Pack sounds

A sound of a themed pack stays in `assets/packs/<pack>/sounds/` and is registered in that pack's `ChapterSetup.animals.sounds` (`src/game/chapterSetups/<pack>.ts`) as `animal id → action → PackSound` (`{ source: require(...), level }`) or a shared `SoundId`. Never `require` a pack file from the game code: the setup names the file and the level, and the game plays it through `PlayableSound` (`SoundId | PackSound`), so removing the pack removes everything it adds. A pack animal's JSON has no `sounds` (declaring them there throws). The shared `import.json` keeps only sounds every chapter uses.

A pack enemy names its sounds the same way in its `enemies[i].sounds` (`running` / `walking`: a shared `EnemyVariant` channel or a `PackSound`, which gets its own spatial channel in `PACK_ENEMY_MOVE_SOUNDS`, `src/game/utils/spatialSounds.ts`; `dying`: a `SoundEffect` or a `PackSound`).

An animal's `sounds` entries play looped while the action lasts; the `idle` one plays as a call now and then (`onAnimalCall` of the entities).

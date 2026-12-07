#!/usr/bin/env bash
# Placeholder voiceover: synthesises public/voiceover/scene-NN.mp3 from src/script.ts with Piper TTS.
# Voice: en_GB southern_english_female (low), OpenSLR 83 data, CC BY-SA 4.0.
# Run from video/: bash scripts/make-voiceover.sh   (needs python3, ffmpeg, network access to github.com)
set -euo pipefail
WORK="${TMPDIR:-/tmp}/veedu-tts"; VOICE=en-gb-southern_english_female-low
mkdir -p "$WORK" public/voiceover
if [ ! -f "$WORK/$VOICE/$VOICE.onnx" ]; then
  curl -sSL -o "$WORK/voice.tar.gz" "https://github.com/rhasspy/piper/releases/download/v0.0.2/voice-$VOICE.tar.gz"
  mkdir -p "$WORK/$VOICE" && tar -xzf "$WORK/voice.tar.gz" -C "$WORK/$VOICE"
fi
[ -x "$WORK/venv/bin/piper" ] || { python3 -m venv "$WORK/venv"; "$WORK/venv/bin/pip" install -q piper-tts; }
npx tsx -e 'import { SCRIPT } from "./src/script"; console.log(JSON.stringify(SCRIPT.map((s) => ({ n: s.n, vo: s.vo }))));' > "$WORK/vo.json"
"$WORK/venv/bin/python" - "$WORK" "$VOICE" <<'PY'
import json, subprocess, sys
work, voice = sys.argv[1], sys.argv[2]
# Respell names the voice mispronounces.
subs = [("Veedu", "Veedoo"), ("UPI", "U P I"), ("MakeMyTrip", "Make My Trip"), ("Ernakulam", "Ernaakulam")]
for s in json.load(open(f"{work}/vo.json")):
    text = s["vo"]
    if not text.strip():
        continue
    for a, b in subs:
        text = text.replace(a, b)
    wav = f"{work}/scene-{s['n']:02d}.wav"
    subprocess.run([f"{work}/venv/bin/piper", "-m", f"{work}/{voice}/{voice}.onnx", "-f", wav,
                    "--sentence-silence", "0.25", "--length-scale", "1.05"], input=text.encode(), check=True, capture_output=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", wav, "-af", "highpass=f=70,loudnorm=I=-16:TP=-1.5",
                    "-ar", "44100", "-ac", "1", "-b:a", "128k", f"public/voiceover/scene-{s['n']:02d}.mp3"], check=True)
    print("scene", s["n"])
PY
npm run docs

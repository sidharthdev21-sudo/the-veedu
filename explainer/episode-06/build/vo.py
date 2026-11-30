"""Generate Episode 06 (outreach plan) voiceover with Kokoro TTS, one clip per scene.
Usage: python3 vo.py <model.onnx> <voices.bin> <outdir>"""
import sys, json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

VOICE, SPEED, LANG = "af_heart", 1.04, "en-us"
PAUSE = 0.55  # seconds of silence at each "//"
# Spoken text (respelled where the TTS mispronounces Kerala place names).
SCENES = [
    "Part of this story is built. The rest is a plan. // I'll show you exactly where the line is.",
    "I built the prototype by directing Claude Code. GitHub stores and ships the code, and Supabase handles login, the database and photos. It's a two-sided product: families search, and hosts manage their listings.",
    "Thirteen commits from August to October. Reviews only from real stays. WhatsApp one tap away. Airbnb calendars synced, so hosts never double-book.",
    "Then I tested it against my own research, and found gaps. Straight-line distances. Areas instead of hospitals. No listings yet. // A Verified label with nothing behind it.",
    "Kerala is on my side here. The state grades homestays Diamond, Gold or Silver, and runs schemes like K-Homes and the Responsible Tourism Mission. Its homestay network is a ready-made source of trusted supply.",
    "So I want people to see The Veedu differently. Other platforms start with a city. We start with the hospital. // Not near the hospital, but a measured walk to the entrance, an all-in family price, and the state's own grade.",
    "That's designed into the product: hospital-first search, a dated facts card, a family share card, and Malayalam throughout.",
    "Supply comes first. I planned to visit every homestay, see the classification certificate, time the walk, confirm the all-in price, and publish it with the date.",
    "Only then would I approach a hospital, starting with Aster Med-city. Fix the product, verify the homestays, get a warm introduction, then a first meeting.",
    "If they say yes, the help desk shares our QR card with families who ask. If it's no, or not yet, families still find us through search and WhatsApp, and I ask again with results.",
    "I'd approach the teams that already field these questions: patient relations and the international desk at Aster, and later the admissions counter that manages Amreeta's guest house.",
    "I'd leave one page behind: checked places to stay near Aster Med-city, for families of patients. Free for families and the hospital. No referral fees. No patient data.",
    "The first meeting is twenty minutes, and mostly listening. How are these questions handled today? What goes wrong for families? Then I'd show the checks, and ask one small thing.",
    "And some lines I'd never cross. No partnered with, without a signed agreement. No hospital logos. No paying staff for referrals. No medical data.",
    "Eight weeks, end to end: fix the product, verify the supply, meet the hospital, soft launch, then review together, and decide whether to continue, adjust, or stop.",
    "None of this has happened yet. But it shows how I'd earn a hospital's trust. // Build first. Verify everything. And ask for permission before attention.",
]

def sentences(text):
    """Split into (sentence, pause_before) chunks; '//' adds a longer pause."""
    import re
    out = []
    for j, block in enumerate(text.split("//")):
        parts = [x for x in re.split(r"(?<=[.?!:])\s+", block.strip()) if x]
        for n, sent in enumerate(parts):
            out.append((sent, PAUSE if (j and n == 0) else (0.12 if out else 0.0)))
    return out

def main(model, voices, out):
    k = Kokoro(model, voices)
    info = []
    for i, text in enumerate(SCENES, 1):
        parts, marks, sr, pos = [], [], 24000, 0.0
        for sent, gap in sentences(text):
            audio, sr = k.create(sent, voice=VOICE, speed=SPEED, lang=LANG)
            if gap:
                parts.append(np.zeros(int(gap * sr), dtype=np.float32)); pos += gap
            marks.append({"at": round(pos, 2), "text": sent})
            parts.append(audio.astype(np.float32)); pos += len(audio) / sr
        a = np.concatenate(parts)
        sf.write(f"{out}/vo_{i}.wav", a, sr)
        info.append({"scene": i, "dur": round(len(a) / sr, 3), "marks": marks})
        print(i, info[-1]["dur"], [(m["at"], m["text"][:28]) for m in marks])
    json.dump(info, open(f"{out}/vo.json", "w"), indent=1)

if __name__ == "__main__":
    main(*sys.argv[1:4])

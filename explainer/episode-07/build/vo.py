"""Generate Episode 07 (channel strategy) voiceover with Kokoro TTS, one clip per scene.
Usage: python3 vo.py <model.onnx> <voices.bin> <outdir>"""
import sys, json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

VOICE, SPEED, LANG = "af_heart", 1.04, "en-us"
PAUSE = 0.55  # seconds of silence at each "//"
# Spoken text (respelled where the TTS mispronounces Kerala place names).
SCENES = [
    "A checked stay is only useful if a family can find it in the hour they need it. // So here's where I planned to show up.",
    "Nine channels, but not all at once. Search, WhatsApp, word of mouth and homestay networks come first. The hospital helpdesk and listing sites come once there's proof. International reach comes last.",
    "Families search the hospital's name the moment the need arrives. So I planned a page for Aster Med-city, written for long-tail searches, in English and Malayalam, with answers AI search can quote.",
    "Most families decide on WhatsApp, together. So every listing gets a share card: the walk time, the all-in price, the map and the host's number, in one message.",
    "Word of mouth matters most when the decision is stressful. After every stay I'd ask one question: did the distance and price match? And make it easy to pass the link on. // No rewards. No paid reviews.",
    "Kerala already grades and supports homestays. Its directory, the Responsible Tourism Mission and homestay associations give me trusted hosts, and those hosts tell their own guests about The Veedu.",
    "And proof beats claims. For every property, a short video from the hospital gate to the front door, so families can see the walk before they call.",
    "Then the international patient helpdesk. Aster already helps foreign patients with hotels, so I wouldn't compete. I'd offer what hotels don't: homes with kitchens for attendants staying weeks, and honest budget options.",
    "The ask is small: share our checked list when an attendant needs it. With written permission. No referral fees. No patient data.",
    "Airbnb and Booking dot com aren't rivals to fight. They're where I'd find hosts, sync their calendars and compare prices. But I'd never pull guests off their platforms. That breaks their rules, and puts my hosts at risk.",
    "Close to the hospital, but never on its premises: taxi stands, pharmacies and canteens could display a small QR card, with each owner's consent.",
    "Later, I'd reach families before they even land, through medical-travel facilitators and Kerala community groups in the Gulf.",
    "Every channel is measured the same way: qualified enquiries, host replies within a day, and whether the facts matched.",
    "None of this has run yet. But each channel says the same thing. // Checked. Honest. Close.",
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

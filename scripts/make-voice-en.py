"""Records the English explanations with Kokoro (open model, Apache 2.0, runs on this computer, no cost).

  pip install kokoro-onnx soundfile
  Download kokoro-v1.0.onnx and voices-v1.0.bin from github.com/thewh1teagle/kokoro-onnx (release model-files-v1.0)
  npx tsx scripts/voice-lines.ts lines.json
  python scripts/make-voice-en.py <folder-with-the-model> lines.json public/voice
  npx tsx scripts/voice-lines.ts
"""
import json
import os
import re
import sys
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

model, lines, out = sys.argv[1:4]
VOICE, SPEED = "af_heart", 0.93
os.makedirs(out, exist_ok=True)
k = Kokoro(f"{model}/kokoro-v1.0.onnx", f"{model}/voices-v1.0.bin")
for n, line in enumerate(json.load(open(lines, encoding="utf-8")), 1):
    path = f"{out}/{line['id']}.mp3"
    if os.path.exists(path):
        continue
    parts = []
    # Sentence by sentence, with a short breath between them.
    for s in re.split(r"(?<=[.?!])\s+(?=[A-Z0-9'])", line["say"]):
        audio, rate = k.create(s, voice=VOICE, speed=SPEED, lang="en-us")
        parts += [audio, np.zeros(int(rate * 0.28), dtype=np.float32)]
    sf.write(path + ".part", np.concatenate(parts), rate, format="MP3", subtype="MPEG_LAYER_III")
    os.replace(path + ".part", path)
    print(n, line["id"], round(sum(map(len, parts)) / rate, 1), "s", flush=True)

# python3 vo.py <scene...> : narrates scripts/<scene>.json, checks it with speech recognition, writes out/<scene>.tl.json
import json, sys, os, re, difflib, numpy as np, soundfile as sf, sherpa_onnx
from scipy.signal import resample_poly
D = os.environ.get('KOKORO', '/tmp/tts/kokoro-en-v0_19/')
A = os.environ.get('ASR', '/tmp/tts/sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8/')
tts = sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(
    kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(model=D+'model.onnx', voices=D+'voices.bin', tokens=D+'tokens.txt', data_dir=D+'espeak-ng-data'), num_threads=int(os.environ.get("THR","4")))))
asr = sherpa_onnx.OfflineRecognizer.from_transducer(encoder=A+'encoder.int8.onnx', decoder=A+'decoder.int8.onnx', joiner=A+'joiner.int8.onnx', tokens=A+'tokens.txt', num_threads=int(os.environ.get("THR","4")), model_type='nemo_transducer')
norm = lambda w: re.sub(r'[^a-z0-9]', '', w.lower())

def words(a, sr):
    s = asr.create_stream(); s.accept_waveform(16000, resample_poly(a, 2, 3).astype('float32')); asr.decode_stream(s)
    out = []
    for tok, t in zip(s.result.tokens, s.result.timestamps):
        if tok.startswith((' ', '▁')) or not out: out.append([tok.strip(' ▁'), t])
        else: out[-1][0] += tok
    return s.result.text, out

for name in sys.argv[1:]:
    S = json.load(open(f'scripts/{name}.json')); t = S.get('lead', .12); lines = {}; parts = []
    for L in S['lines']:
        g = tts.generate(L.get('say', L['text']), sid=S['voice'], speed=L.get('speed', S.get('speed', 1.08)))
        a = np.array(g.samples); sr = g.sample_rate
        i = np.where(abs(a) > .012)[0]; a = a[max(0, i[0]-300):i[-1]+2200]; a = a/abs(a).max()*.8
        a[-600:] *= np.linspace(1, 0, 600)
        heard, hw = words(a, sr); dur = len(a)/sr
        disp = L['text'].split()
        # align shown words to heard words; interpolate the rest by character count
        m = difflib.SequenceMatcher(None, [norm(w) for w in disp], [norm(w[0]) for w in hw], autojunk=False)
        T = [None]*len(disp)
        for b in m.get_matching_blocks():
            for k in range(b.size): T[b.a+k] = float(hw[b.b+k][1])
        T[0] = 0.0; T.append(dur); cum = np.concatenate([[0], np.cumsum([len(w)+1.5 for w in disp])]).tolist()
        known = [k for k, v in enumerate(T) if v is not None]
        T = np.maximum.accumulate(np.interp(cum, [cum[k] for k in known], [T[k] for k in known])).tolist()
        lines[L['id']] = dict(t0=round(t, 3), t1=round(t+dur, 3), words=[[w, round(t+T[k], 3)] for k, w in enumerate(disp)], cap=L.get('cap', True))
        parts.append((t, a)); r = difflib.SequenceMatcher(None, norm(L.get('say', L['text'])), norm(heard)).ratio()
        print(f"{name}.{L['id']} {t:6.2f}+{dur:5.2f} match {r:.2f} {'' if r > .93 else '<<< '+heard}")
        t += dur+L.get('gap', .22)
    d = t+S.get('tail', .5); buf = np.zeros(int(d*24000)+1)
    for t0, a in parts: i = int(t0*24000); buf[i:i+len(a)] += a[:len(buf)-i]
    os.makedirs('out', exist_ok=True); sf.write(f'out/{name}.vo.wav', buf, 24000)
    json.dump(dict(dur=round(d, 3), lines=lines), open(f'out/{name}.tl.json', 'w')); print(name, 'duration', round(d, 2))

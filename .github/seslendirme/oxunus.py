"""Ərəb, fars və ivrit: yazıda saitlər yoxdur, ona görə sözü dərsdəki oxunuşdan (content/*.js) fonetik yazıya çevirib səsləndiririk."""
import glob, json, re
import numpy as np

V = 'aeiouâāīū'
MAP = {
    'ar': [('th', 'θ'), ('dh', 'ð'), ('ā', 'aː'), ('ī', 'iː'), ('ū', 'uː'), ('ḥ', 'ħ'), ('ʿ', 'ʕ'), ('ʾ', 'ʔ'), ('ğ', 'ɣ'), ('c', 'dʒ'), ('ş', 'ʃ'), ('ṣ', 'sˤ'), ('ḍ', 'dˤ'), ('ṭ', 'tˤ'), ('ẓ', 'ðˤ'), ('y', 'j')],
    'fa': [('âa', 'ɑːʔa'), ('aa', 'aʔ'), ('â', 'ɑː'), ('i', 'iː'), ('u', 'uː'), ('ç', 'tʃ'), ('c', 'dʒ'), ('ğ', 'ɢ'), ('q', 'ɢ'), ('j', 'ʒ'), ('ş', 'ʃ'), ('y', 'j'), ('g', 'ɡ'), ("'", 'ʔ')],
    'he': [('ş', 'ʃ'), ('c', 'dʒ'), ('ç', 'tʃ'), ('j', 'ʒ'), ('y', 'j'), ('g', 'ɡ'), ('e', 'ɛ'), ('o', 'ɔ'), ("'", 'ʔ')],
}
# ivrit: vurğusu sonda olmayan sözlər
HE_PEN = set('''bayit mayim layla boker tapuax ştayim teşa kama şmone aba ima anaxnu nosea nosaat otobus telefon student dana yosi leyla mitsi eyfo baku şeva perax lama'''.split())


def stress(c, w):
    """vurğulu saitin yeri"""
    v = [m.start() for m in re.finditer(r'[%s]' % V, w)]
    if len(v) < 2:
        return -1
    if c == 'fa':
        return v[0] if re.match(r'(ne)?mi', w) and len(v) > 2 else v[-1]
    if c == 'he':
        b = re.sub(r'^.*-', '', w)
        return v[-2] if b in HE_PEN or re.search(r'e[^aeiou]{1,2}e[^aeiou]+$', b) else v[-1]
    tail = w[v[-1]:]
    if (w[v[-1]] in 'āīū' and len(tail) > 1) or re.search(r'[^aeiou]{2}$', tail):
        return v[-1]
    if len(v) == 2 or w[v[-2]] in 'āīū' or len(re.sub(r'th|dh', 'T', w[v[-2] + 1:v[-1]])) > 1:
        return v[-2]
    return v[-3]


def ipa(c, text):
    out = []
    for w in text.lower().replace('i̇', 'i').split():
        t = w.rstrip('.,!?')
        s, o, i = stress(c, t), '', 0
        while i < len(t):
            if i == s:
                o += 'ˈ'
            if c == 'ar' and i == 0 and t[0] in V:
                o += 'ʔ'
            for a, b in MAP[c]:
                if t.startswith(a, i):
                    o += b
                    i += len(a)
                    break
            else:
                o += '' if t[i] == '-' else t[i]
                i += 1
        out.append(o + w[len(t):])
    return ' '.join(out)


# dil → səs. İvrit üçün azad lisenziyalı səs yoxdur: fonetik yazını bütün səsləri olan polyak səsi oxuyur
VOICE = {'ar': 'vits-piper-ar_JO-kareem-medium', 'fa': 'vits-piper-fa_IR-ganji_adabi-medium', 'he': 'vits-piper-pl_PL-gosia-medium'}


class Voice:
    def __init__(self, folder, threads=2):
        import onnxruntime as ort
        f = glob.glob(folder + '/*.onnx')[0]
        o = ort.SessionOptions()
        o.intra_op_num_threads = threads
        self.s = ort.InferenceSession(f, o, providers=['CPUExecutionProvider'])
        j = json.load(open(f + '.json', encoding='utf-8'))
        self.m, self.sr = j['phoneme_id_map'], j['audio']['sample_rate']

    def say(self, p, scale=1.15, noise=.5, w=.6):
        if len(p) < 7:  # tək hecalı söz: bir az uzun deyilsin
            scale *= 1.35
        ids = [*self.m['^'], *self.m['_']]
        for ch in p:
            if ch in self.m:
                ids += [*self.m[ch], *self.m['_']]
        ids += self.m['$']
        a = self.s.run(None, {'input': np.array([ids], 'int64'), 'input_lengths': np.array([len(ids)], 'int64'), 'scales': np.array([noise, scale, w], 'float32')})[0]
        return np.array(a, 'f').reshape(-1), self.sr

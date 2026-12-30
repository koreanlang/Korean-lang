"""yeni.json-dakı mətnləri səsləndirir (koreyaca, fransızca Supertonic 2; yaponca, rusca, ispanca, almanca Supertonic 3; çincə Kokoro; ərəbcə, farsca, ivritcə Piper), nitq tanıma ilə yoxlayır və ses/ qovluğuna yazır."""
import difflib, glob, json, os, re, subprocess, sys, tempfile, unicodedata
import numpy as np
import sherpa_onnx as so

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import oxunus  # noqa: E402

MODEL = sys.argv[1]
st = glob.glob(MODEL + '/sherpa-onnx-supertonic-tts*/')[0]
sv = glob.glob(MODEL + '/sherpa-onnx-sense-voice*/')[0]
SKIP = '.github/seslendirme/alinmayanlar.json'
tts = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(num_threads=2, supertonic=so.OfflineTtsSupertonicModelConfig(
    st + 'duration_predictor.int8.onnx', st + 'text_encoder.int8.onnx', st + 'vector_estimator.int8.onnx',
    st + 'vocoder.int8.onnx', st + 'tts.json', st + 'unicode_indexer.bin', st + 'voice.bin'))))
rec = so.OfflineRecognizer.from_sense_voice(model=sv + 'model.int8.onnx', tokens=sv + 'tokens.txt', language='ko', use_itn=False, num_threads=2)

# Fransızca: Parakeet v3 eşidir, eSpeak isə yazını səsə çevirir (parle = parles, eyni səslənir)
fr = None


def french():
    global fr
    if fr:
        return fr
    import logging
    import espeakng_loader
    from phonemizer.backend import EspeakBackend
    from phonemizer.backend.espeak.wrapper import EspeakWrapper
    EspeakWrapper.set_library(espeakng_loader.get_library_path())
    EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
    pk = glob.glob(MODEL + '/sherpa-onnx-nemo-parakeet*/')[0]
    asr = so.OfflineRecognizer.from_transducer(encoder=pk + 'encoder.int8.onnx', decoder=pk + 'decoder.int8.onnx', joiner=pk + 'joiner.int8.onnx',
                                               tokens=pk + 'tokens.txt', num_threads=2, model_type='nemo_transducer')
    es = EspeakBackend('fr-fr', language_switch='remove-flags', logger=logging.getLogger('espeak'))
    tab = str.maketrans({'ɛ': 'e', 'ɔ': 'o', 'œ': 'ø', 'ə': 'ø', 'ɑ': 'a'})
    fr = asr, lambda t: re.sub(r'[\s‿ː-]', '', (es.phonemize([t], strip=True) or [''])[0]).translate(tab)
    return fr


def score_fr(f, want, lang='fr'):
    asr, ph = french()
    if lang != 'fr':
        ph = phon(lang)
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ar', '16000', '-ac', '1', '-'], capture_output=True, check=True).stdout
    a, best = np.frombuffer(raw, 'f'), 0
    for n in ((1,) if len(want.split()) > 2 else (3, 1)):  # tək söz üç dəfə təkrarlananda daha dəqiq tanınır
        z = asr.create_stream()
        z.accept_waveform(16000, np.concatenate([np.zeros(5600, 'f')] + [np.concatenate([a, np.zeros(4000, 'f')])] * n))
        asr.decode_stream(z)
        best = max(best, difflib.SequenceMatcher(None, ph(z.result.text), ph(want) * n).ratio())
        if lang == 'ru':  # tanıma "ё" əvəzinə "е" yazır: hərfləri də tutuşdur
            h = lambda t: re.sub(r'[^\w]', '', t.lower()).replace('ё', 'е')
            best = max(best, difflib.SequenceMatcher(None, h(z.result.text), h(want) * n).ratio())
        if best >= .97:
            break
    return best


# Rusca, ispanca, almanca: Supertonic 3 oxuyur, Parakeet v3 eşidir, eSpeak hər iki yazını səsə çevirir
PH = {}


def phon(lang):
    if lang not in PH:
        import logging
        from phonemizer.backend import EspeakBackend
        french()  # eSpeak kitabxanasını hazırlayır
        es = EspeakBackend({'ru': 'ru', 'es': 'es', 'de': 'de'}[lang], language_switch='remove-flags', logger=logging.getLogger('espeak'))
        PH[lang] = lambda t: re.sub(r'[\s‿ː-]', '', (es.phonemize([t], strip=True) or [''])[0]).translate(str.maketrans({'ɛ': 'e', 'ɔ': 'o', 'ɪ': 'i', 'ʊ': 'u', 'ɐ': 'a', 'ʌ': 'a', 'æ': 'a', 'ə': 'a'}))
    return PH[lang]


def chinese():
    global zh
    if not zh:
        k = glob.glob(MODEL + '/kokoro-multi-lang*/')[0]
        zh = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(num_threads=2, kokoro=so.OfflineTtsKokoroModelConfig(
            model=k + 'model.onnx', voices=k + 'voices.bin', tokens=k + 'tokens.txt', data_dir=k + 'espeak-ng-data', lexicon=k + 'lexicon-us-en.txt,' + k + 'lexicon-zh.txt')))), \
            so.OfflineRecognizer.from_sense_voice(model=sv + 'model.int8.onnx', tokens=sv + 'tokens.txt', language='zh', use_itn=False, num_threads=2)
    return zh


zh, PIPER = None, {}


def score_zh(f, want):  # eyni səslənən ieroqliflər bir sayılır: pinyin (tonsuz) tutuşdurulur
    from pypinyin import lazy_pinyin
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ar', '16000', '-ac', '1', '-'], capture_output=True, check=True).stdout
    z, s = np.zeros(5000, 'f'), chinese()[1].create_stream()
    n = 3 if len(re.sub(r'\W', '', want)) < 3 else 1  # tək heca üç dəfə təkrarlananda daha dəqiq tanınır
    s.accept_waveform(16000, np.concatenate([z] + [np.concatenate([np.frombuffer(raw, 'f'), z])] * n))
    chinese()[1].decode_stream(s)
    py = lambda t: ''.join(lazy_pinyin(re.sub(r'[^\w]', '', t)))
    return difflib.SequenceMatcher(None, py(s.result.text), py(want) * n).ratio()


# Yaponca: Supertonic 3 oxuyur, SenseVoice eşidir, hər iki yazı kanaya çevrilib tutuşdurulur
ja = None


def japanese():
    global ja
    if ja:
        return ja
    import fugashi
    s3 = glob.glob(MODEL + '/sherpa-onnx-supertonic-3*/')[0]
    voice = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(num_threads=2, supertonic=so.OfflineTtsSupertonicModelConfig(
        s3 + 'duration_predictor.int8.onnx', s3 + 'text_encoder.int8.onnx', s3 + 'vector_estimator.int8.onnx',
        s3 + 'vocoder.int8.onnx', s3 + 'tts.json', s3 + 'unicode_indexer.bin', s3 + 'voice.bin'))))
    asr = so.OfflineRecognizer.from_sense_voice(model=sv + 'model.int8.onnx', tokens=sv + 'tokens.txt', language='ja', use_itn=False, num_threads=2)
    tag = fugashi.Tagger()
    num = str.maketrans('0123456789', '〇一二三四五六七八九')

    def kana(t):
        t = re.sub(r'10+', lambda m: {2: '十', 3: '百', 4: '千'}.get(len(m[0]), m[0]), re.sub(r'[^\w]', '', t)).translate(num)
        t = ''.join(chr(ord(c) + 0x60) if 'ぁ' <= c <= 'ゖ' else c for w in tag(t) for c in (w.feature.pron or w.surface))
        t = t.replace('ワタクシ', 'ワタシ')
        # uzun sait eyni yazılsın: オカアサン = オカーサン
        for row, v in (('アカガサザタダナハバパマヤラワャ', 'ア'), ('イキギシジチニヒビピミリ', 'イ'), ('ウクグスズツヌフブプムユルュ', 'ウ'), ('エケゲセゼテデネヘベペメレ', 'エイ'), ('オコゴソゾトドノホボポモヨロョ', 'オウ')):
            t = re.sub(f'(?<=[{row}])[{v}]', 'ー', t)
        return t
    ja = voice, asr, kana
    return ja


def score_ja(f, x):
    _, asr, kana = japanese()
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ar', '16000', '-ac', '1', '-'], capture_output=True, check=True).stdout
    z = np.zeros(5000, 'f')
    s = asr.create_stream()
    s.accept_waveform(16000, np.concatenate([z, np.frombuffer(raw, 'f'), z]))
    asr.decode_stream(s)
    h = s.result.text
    for a, b in ('お母さん', 'おかあさん'), ('お父さん', 'おとうさん'), ('お兄さん', 'おにいさん'), ('お姉さん', 'おねえさん'):
        h = h.replace(a, b)
    # 家 iki cür oxunur: いえ, うち
    return max(difflib.SequenceMatcher(None, kana(v), kana(w)).ratio() for w in (x['s'], x['r']) for v in {h, h.replace('家', 'うち'), h.replace('家', 'いえ')})


def gen(text, sid, steps, speed, lang='ko'):
    g = so.GenerationConfig()
    g.sid, g.num_steps, g.speed, g.extra = sid, steps, speed, {'lang': lang}
    o = (tts if lang in ('ko', 'fr') else japanese()[0]).generate(text, g)
    return np.array(o.samples, 'f'), o.sample_rate


def save(a, sr, f):  # səssiz ucları kəs, səsi bərabərləşdir, mp3 yaz
    e = np.where(np.abs(a) > .006)[0]
    a = a[max(0, e[0] - int(.07 * sr)):e[-1] + int(.16 * sr)].copy()
    a *= min(.95 / np.abs(a).max(), .12 / np.sqrt((a[np.abs(a) > .01] ** 2).mean()))
    n = min(2000, len(a) // 3)
    a[:min(300, n)] *= np.linspace(0, 1, min(300, n))
    a[-n:] *= np.linspace(1, 0, n)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-ar', '24000', '-b:a', '40k',
                    '-write_xing', '0', '-map_metadata', '-1', f], input=a.astype('f').tobytes(), check=True)


def hear(f):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ar', '16000', '-ac', '1', '-'], capture_output=True, check=True).stdout
    z = np.zeros(5000, 'f')
    s = rec.create_stream()
    s.accept_waveform(16000, np.concatenate([z, np.frombuffer(raw, 'f'), z]))
    rec.decode_stream(s)
    return s.result.text


# Tanıma rəqəmi "7" kimi yaza bilər; eyni səslənən saitlər (ㅐ/ㅔ, ㅚ/ㅙ/ㅞ) bir sayılır
NUM = {'일': '1', '이': '2', '삼': '3', '사': '4', '오': '5', '육': '6', '칠': '7', '팔': '8', '구': '9', '십': '10', '하나': '1', '한': '1',
       '두': '2', '둘': '2', '세': '3', '셋': '3', '네': '4', '넷': '4', '다섯': '5', '여섯': '6', '일곱': '7', '여덟': '8', '아홉': '9',
       '열': '10', '백': '100', '천': '1000', '만': '10000', '이천': '2000', '삼천': '3000'}
SAME = str.maketrans({'\u1162': '\u1166', '\u1164': '\u1168', '\u116c': '\u1170', '\u116b': '\u1170'})


def norm(s):
    s = unicodedata.normalize('NFD', re.sub(r'[^\w]', '', s)).translate(SAME)
    for c in '\u110c\u110d\u110e':
        for a, b in ('\u1163\u1161', '\u1167\u1165', '\u116d\u1169', '\u1172\u116e'):
            s = s.replace(c + a, c + b)
    return s


def score(heard, want):
    v = {want}
    for a in sorted(NUM, key=len, reverse=True):
        if len(v) < 100:
            v |= {re.sub(r'(^| )' + a + r'(?= |$)', r'\g<1>' + NUM[a], x) for x in v}
    return max(difflib.SequenceMatcher(None, norm(heard), norm(x)).ratio() for x in v)


TRY = [(1, 8, .92, 0), (1, 12, .92, 1), (1, 14, .85, 0), (1, 10, 1, 1), (1, 16, .8, 1), (1, 20, .95, 0), (0, 12, .9, 1), (0, 16, .85, 0), (3, 12, .9, 1)]
TRY_FR = [(0, 10, .9), (0, 16, .85), (1, 10, .9), (3, 12, .9), (0, 12, 1), (1, 16, .82), (2, 12, .9), (0, 20, .8), (4, 12, .9)]
TRY_JA = [(0, 10, .9), (0, 16, .85), (1, 10, .9), (3, 12, .9), (1, 16, .82)]
new = json.load(open(os.environ.get('YENI', 'yeni.json'), encoding='utf-8'))
skip = json.load(open(SKIP, encoding='utf-8')) if os.path.exists(SKIP) else []
tmp = tempfile.mkdtemp()
done = 0
for x in new:
    k, f, best = x['k'], f"ses/{x['f']}.mp3", 0
    assert re.fullmatch(r'[0-9a-z]+', x['f'])
    good = .999 if len(k) == 1 else .97 if len(k) < 5 else .93
    if x.get('c') in oxunus.VOICE:  # oxunuş dərsdə yazılıb, ona görə nitq tanıma ilə yoxlamağa ehtiyac yoxdur
        c, p = x['c'], oxunus.ipa(x['c'], x['r'])
        if p:
            v = PIPER.get(c) or PIPER.setdefault(c, oxunus.Voice(MODEL + '/' + oxunus.VOICE[c]))
            a, sr = v.say(p if p[-1] in '.?!' else p + '.')
            save(a, sr, f'{tmp}/best.mp3')
            best = 1
    if x.get('c') == 'zh':
        t = re.sub(r'\s', '', x['s'])
        for sid, speed in (3, .85), (4, .85), (10, .8), (58, .85):
            o = chinese()[0].generate(t if t[-1] in '。？！' else t + '。', sid=sid, speed=speed)
            c = f'{tmp}/c.mp3'
            save(np.array(o.samples, 'f'), o.sample_rate, c)
            q = score_zh(c, x['s'])
            if q > best:
                best = q
                os.replace(c, f'{tmp}/best.mp3')
            if q >= .97:
                break
    if x.get('c') in ('fr', 'ru', 'es', 'de'):
        for sid, steps, speed in TRY_FR if x['c'] == 'fr' else TRY_FR[:6]:
            a, sr = gen(x['s'] if re.search(r'[.?!]$', x['s']) else x['s'] + '.', sid, steps, speed, x['c'])
            if (np.abs(a) > .03).sum() < 800:
                continue
            c = f'{tmp}/c.mp3'
            save(a, sr, c)
            q = score_fr(c, x['s'], x['c'])
            if q > best:
                best = q
                os.replace(c, f'{tmp}/best.mp3')
            if q >= .97:
                break
        if best < (.88 if x['c'] == 'fr' else .8):
            best = 0
        elif x['c'] != 'fr':
            best = max(best, .85)
    if x.get('c') == 'ja':
        t = re.sub(r'\s', '', x['r'] if len(x['s']) < 5 else x['s'])  # tək söz kana ilə: oxunuşu dəqiq olsun
        for sid, steps, speed in TRY_JA:
            a, sr = gen(t if t[-1] in '。？！' else t + '。', sid, steps, speed, 'ja')
            if (np.abs(a) > .03).sum() < 800:
                continue
            c = f'{tmp}/c.mp3'
            save(a, sr, c)
            q = score_ja(c, x)
            if q > best:
                best = q
                os.replace(c, f'{tmp}/best.mp3')
            if q >= .95:
                break
        if best < .88:
            best = 0
    for i, (sid, steps, speed, dot) in enumerate(TRY if x.get('c', 'ko') == 'ko' else []):
        a, sr = gen(k + '.' if dot else re.sub(r'[‘’~]', '', x['s']), sid, steps, speed)
        if (np.abs(a) > .03).sum() < 800:
            continue
        c = f'{tmp}/c.mp3'
        save(a, sr, c)
        q = score(hear(c), k)
        if q > best:
            best = q
            os.replace(c, f'{tmp}/best.mp3')
        if q >= good:
            break
    if best >= (.999 if len(k) == 1 or (x.get('c') == 'ja' and len(k) == 4) else .7 if x.get('c') == 'zh' and len(k) < 6 else .85) and best:
        subprocess.run(['cp', f'{tmp}/best.mp3', f], check=True)
        done += 1
    else:
        skip.append(k)  # yaxşı alınmadı: bunu cihazın öz səsi oxuyacaq
    print(('OK   ' if best >= .85 else 'ZEIF ') + k, round(best, 2), flush=True)

names = ' '.join(sorted(n[:-4] for n in os.listdir('ses') if n.endswith('.mp3')))
with open('ses/siyahi.js', 'w', encoding='utf-8') as o:
    o.write('/* Hazır səslərin siyahısı. Səslər Supertonic 2 və 3 (OpenRAIL-M), Kokoro (Apache 2.0) və Piper ilə yaradılıb. Bu faylı GitHub özü yeniləyir. */\n')
    o.write(f"D.audio.setPack('{names}');\n")
if skip:
    json.dump(sorted(set(skip)), open(SKIP, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f'Yeni səs: {done}, alınmayan: {len(new) - done}')
